import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { supabaseAdmin } from "@/lib/supabase";
import { requireAdminPermission } from "@/lib/admin-store";
import { withRouteLatency } from "@/lib/latency-tracker";

export const dynamic = "force-dynamic";

interface ContactInquiry {
  id: string;
  name: string;
  phone: string;
  formattedPhone: string;
  email?: string;
  type: string;
  trade?: string;
  headcount?: string;
  city?: string;
  message: string;
  source?: string;
  createdAt?: string;
  created_at?: string;
}

// In-memory rate limiting store: IP -> last submission timestamp
const rateLimitMap = new Map<string, number>();
const RATE_LIMIT_WINDOW_MS = 10000; // 10 seconds cooldown between submissions per IP

const DATA_FILE = path.join(process.cwd(), "data", "inquiries.json");

function sanitizeString(str: string): string {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;")
    .trim();
}

function loadInquiries(): ContactInquiry[] {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, "utf-8");
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error("Failed to read inquiries.json:", err);
  }
  return [];
}

function saveInquiries(inquiries: ContactInquiry[]): boolean {
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(inquiries, null, 2), "utf-8");
    return true;
  } catch (err) {
    console.error("Failed to write inquiries.json:", err);
    return false;
  }
}

export async function POST(request: Request) {
  return withRouteLatency("POST /api/contact", async () => {
  try {
    // 1. IP extraction & Rate Limiting Check
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "127.0.0.1";

    const now = Date.now();
    const lastSubmitTime = rateLimitMap.get(ip);
    if (lastSubmitTime && now - lastSubmitTime < RATE_LIMIT_WINDOW_MS) {
      const waitSeconds = Math.ceil((RATE_LIMIT_WINDOW_MS - (now - lastSubmitTime)) / 1000);
      return NextResponse.json(
        {
          error: `Too many inquiries submitted from this connection. Please wait ${waitSeconds}s before submitting again.`,
        },
        { status: 429 }
      );
    }

    const body = await request.json();

    // 2. Anti-Bot Honeypot Trap
    // If a hidden honeypot field has any value, a bot filled it out -> silently reject with dummy success or drop
    if (body.hp_website || body.hp_company) {
      return NextResponse.json(
        { success: true, message: "Inquiry received." },
        { status: 200 }
      );
    }

    const { name, phone, email, type, message } = body;

    // 3. Server-Side Validation: Name (default to Site Contractor if submitted from quick widget)
    const rawName = (name && typeof name === "string" && name.trim().length > 0)
      ? name
      : (body.source === "Floating Builder Desk" ? "Site Contractor" : "");

    if (!rawName) {
      return NextResponse.json(
        { error: "Full name is required." },
        { status: 400 }
      );
    }
    const cleanName = sanitizeString(rawName);
    if (cleanName.length < 2 || cleanName.length > 60) {
      return NextResponse.json(
        { error: "Name must be between 2 and 60 characters." },
        { status: 400 }
      );
    }
    // Prevent script or special character injection in name
    if (!/^[a-zA-Z\s.'-]+$/.test(cleanName)) {
      return NextResponse.json(
        { error: "Name can only contain alphabetic letters, spaces, hyphens, and periods." },
        { status: 400 }
      );
    }

    // 4. Strict Server-Side Validation: Phone (Indian Mobile standard: exactly 10 digits starting with 6-9)
    if (!phone || typeof phone !== "string") {
      return NextResponse.json(
        { error: "Valid mobile phone number is required." },
        { status: 400 }
      );
    }
    // Strip any non-digit character
    const rawDigits = phone.replace(/\D/g, "");
    
    // Normalize: if user entered with country code 91 + 10 digits (12 digits total), extract the 10 digits
    let tenDigitPhone = rawDigits;
    if (rawDigits.length === 12 && rawDigits.startsWith("91")) {
      tenDigitPhone = rawDigits.slice(2);
    } else if (rawDigits.length === 11 && rawDigits.startsWith("0")) {
      tenDigitPhone = rawDigits.slice(1);
    }

    if (!/^[6-9]\d{9}$/.test(tenDigitPhone)) {
      return NextResponse.json(
        {
          error:
            "Invalid mobile number. Must be exactly 10 numeric digits starting with 6, 7, 8, or 9.",
        },
        { status: 400 }
      );
    }

    // 5. Strict Server-Side Validation: Email (Optional, but if provided must be RFC-compliant)
    let cleanEmail: string | undefined = undefined;
    if (email && typeof email === "string" && email.trim().length > 0) {
      const trimmedEmail = email.trim().toLowerCase();
      if (trimmedEmail.length > 100) {
        return NextResponse.json(
          { error: "Email address exceeds maximum length (100 characters)." },
          { status: 400 }
        );
      }
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(trimmedEmail)) {
        return NextResponse.json(
          { error: "Please enter a valid email address (e.g., name@company.com)." },
          { status: 400 }
        );
      }
      cleanEmail = sanitizeString(trimmedEmail);
    }

    // 6. Strict Server-Side Validation: Category Type
    const ALLOWED_TYPES = [
      "Contractor",
      "General Contractor",
      "Builder",
      "Agency",
      "Worker",
      "Other",
    ];
    const cleanType = ALLOWED_TYPES.includes(type) ? type : "Contractor";

    // 7. Server-Side Validation: Message (default for quick callback widgets)
    const rawMessage = (message && typeof message === "string" && message.trim().length > 0)
      ? message
      : `Priority callback requested for ${body.headcount || "10-25"} ${body.trade || "workers"} in ${body.city || "Delhi NCR"}.`;

    const cleanMessage = sanitizeString(rawMessage);
    if (cleanMessage.length < 5) {
      return NextResponse.json(
        { error: "Message is too short. Please provide at least 5 characters." },
        { status: 400 }
      );
    }
    if (cleanMessage.length > 1500) {
      return NextResponse.json(
        { error: "Message exceeds maximum permitted length (1500 characters)." },
        { status: 400 }
      );
    }

    // 8. Record Rate Limit
    rateLimitMap.set(ip, now);

    // 9. Persist to Supabase PostgreSQL (Primary Production Datastore)
    let supabaseId: string | null = null;
    try {
      const { data: dbData, error: dbError } = await supabaseAdmin
        .from("inquiries")
        .insert([
          {
            name: cleanName,
            phone: tenDigitPhone,
            email: cleanEmail || null,
            type: cleanType,
            trade: body.trade || null,
            headcount: body.headcount || null,
            city: body.city || "Delhi NCR",
            message: cleanMessage,
            source: body.source || "Website Contact Form",
          },
        ])
        .select("id")
        .single();

      if (dbError) {
        console.error("Supabase insert warning:", dbError.message);
      } else if (dbData?.id) {
        supabaseId = dbData.id;
      }
    } catch (dbErr) {
      console.error("Supabase connection exception:", dbErr);
    }

    // 10. Persist to Local JSON ONLY as an offline/dev fallback when Supabase fails.
    // Never write PII (or client IPs / User-Agents) to disk when Supabase already stores it safely.
    const fallbackId = supabaseId || `inq-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
    let persistedLocally = false;

    if (!supabaseId && process.env.NODE_ENV !== "production") {
      const fallbackInquiry: ContactInquiry = {
        id: fallbackId,
        name: cleanName,
        phone: tenDigitPhone,
        formattedPhone: `+91 ${tenDigitPhone.slice(0, 5)} ${tenDigitPhone.slice(5)}`,
        email: cleanEmail,
        type: cleanType,
        trade: body.trade || undefined,
        headcount: body.headcount || undefined,
        city: body.city || "Delhi NCR",
        message: cleanMessage,
        source: body.source || "Website Contact Form",
        createdAt: new Date().toISOString(),
      };

      const inquiries = loadInquiries();
      inquiries.unshift(fallbackInquiry);
      persistedLocally = saveInquiries(inquiries);
    }

    return NextResponse.json({
      success: true,
      message: "Your inquiry has been securely verified and submitted to our workforce desk.",
      inquiryId: fallbackId,
      persistedToSupabase: Boolean(supabaseId),
      persistedLocally,
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Internal server error while processing your request." },
      { status: 500 }
    );
  }
  });
}

// GET /api/contact - Protected Admin retrieval of inquiries ("inquiries" permission required)
export async function GET(request: Request) {
  return withRouteLatency("GET /api/contact", async () => {
  const auth = await requireAdminPermission("inquiries");
  if ("errorResponse" in auth) return auth.errorResponse;

  const { searchParams } = new URL(request.url);
  const rawPage = parseInt(searchParams.get("page") || "1", 10);
  const rawLimit = parseInt(searchParams.get("limit") || "25", 10);
  const page = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1;
  const limit = Number.isFinite(rawLimit) && rawLimit > 0 ? Math.min(rawLimit, 500) : 25;
  const typeFilter = (searchParams.get("type") || "").trim();
  const search = (searchParams.get("search") || "").trim();
  const offset = (page - 1) * limit;
  const noStoreHeaders = { "Cache-Control": "private, no-store" };

  try {
    let query = supabaseAdmin
      .from("inquiries")
      .select("*", { count: "exact" })
      .order("created_at", { ascending: false });

    if (typeFilter && typeFilter !== "All") {
      query = query.eq("type", typeFilter);
    }

    if (search) {
      const safeTerm = search.replace(/[%_,()]/g, " ").trim();
      if (safeTerm) {
        query = query.or(
          `name.ilike.%${safeTerm}%,phone.ilike.%${safeTerm}%,city.ilike.%${safeTerm}%,trade.ilike.%${safeTerm}%,message.ilike.%${safeTerm}%,source.ilike.%${safeTerm}%`
        );
      }
    }

    const { data, error, count } = await query.range(offset, offset + limit - 1);

    if (!error && data) {
      const total = count ?? data.length;
      const totalPages = Math.max(1, Math.ceil(total / limit));
      return NextResponse.json(
        {
          success: true,
          source: "supabase",
          total,
          page,
          limit,
          totalPages,
          hasMore: offset + data.length < total,
          inquiries: data,
        },
        { headers: noStoreHeaders }
      );
    }
  } catch (err) {
    console.error("Supabase fetch failed, falling back to local storage:", err);
  }

  // Strip any legacy ipAddress/userAgent fields from local snapshot responses
  const rawInquiries = loadInquiries() as Array<ContactInquiry & { ipAddress?: string; userAgent?: string }>;
  const filtered = rawInquiries
    .map(({ ipAddress: _ip, userAgent: _ua, ...rest }) => rest)
    .filter((item) => {
      if (typeFilter && typeFilter !== "All" && item.type !== typeFilter) return false;
      if (!search) return true;
      const q = search.toLowerCase();
      return (
        item.name?.toLowerCase().includes(q) ||
        item.phone?.toLowerCase().includes(q) ||
        item.city?.toLowerCase().includes(q) ||
        item.trade?.toLowerCase().includes(q) ||
        item.message?.toLowerCase().includes(q) ||
        item.source?.toLowerCase().includes(q)
      );
    });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const paged = filtered.slice(offset, offset + limit);

  return NextResponse.json(
    {
      success: true,
      source: "local_fallback",
      total,
      page,
      limit,
      totalPages,
      hasMore: offset + paged.length < total,
      inquiries: paged,
    },
    { headers: noStoreHeaders }
  );
  });
}

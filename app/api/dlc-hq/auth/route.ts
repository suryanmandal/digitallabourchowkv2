import { NextRequest, NextResponse } from "next/server";
import {
  AdminAuthError,
  bootstrapRootAdmin,
  findUserByUsername,
  getAuthenticatedAdminUser,
  needsRootSetup,
  toSafeUser,
  verifyPin,
} from "@/lib/admin-store";
import { ADMIN_SESSION_COOKIE, signSessionToken } from "@/lib/session-token";

export const dynamic = "force-dynamic";

const MAX_ATTEMPTS = 5;
const LOCKOUT_MS = 60_000;
const loginFailures = new Map<string, { count: number; lockedUntil: number }>();

function getClientIp(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "127.0.0.1"
  );
}

function setSessionCookie(res: NextResponse, token: string): void {
  res.cookies.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
}

// GET /api/dlc-hq/auth — Check whether setup is needed and return current safe session user
export async function GET() {
  try {
    const [{ needsSetup, backend }, user] = await Promise.all([
      needsRootSetup(),
      getAuthenticatedAdminUser(),
    ]);

    return NextResponse.json({
      needsSetup,
      authenticated: Boolean(user),
      user,
      storageBackend: backend,
    });
  } catch (err) {
    console.error("Auth status error:", err);
    return NextResponse.json({ error: "Failed checking admin auth state." }, { status: 500 });
  }
}

// POST /api/dlc-hq/auth — First-run Root Admin setup OR User + PIN login
export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const now = Date.now();
  const lockInfo = loginFailures.get(ip);

  if (lockInfo && lockInfo.lockedUntil > now) {
    const waitSec = Math.ceil((lockInfo.lockedUntil - now) / 1000);
    return NextResponse.json(
      { error: `Too many failed PIN attempts. Wait ${waitSec}s before trying again.` },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();
    const action = body?.action === "setup" ? "setup" : "login";

    if (action === "setup") {
      const user = await bootstrapRootAdmin({
        username: String(body.username || ""),
        displayName: String(body.displayName || "Primary Admin"),
        pin: String(body.pin || ""),
      });

      const token = await signSessionToken(user.id);
      const res = NextResponse.json({ success: true, user });
      setSessionCookie(res, token);
      return res;
    }

    const username = String(body.username || "").trim().toLowerCase();
    const pin = String(body.pin || "");
    if (!username || !pin) {
      return NextResponse.json(
        { error: "Username and PIN are required." },
        { status: 400 }
      );
    }

    const stored = await findUserByUsername(username);
    const valid = stored ? verifyPin(pin, stored.pinHash) : false;

    if (!stored || !valid) {
      const prev = loginFailures.get(ip) || { count: 0, lockedUntil: 0 };
      const count = prev.count + 1;
      loginFailures.set(ip, {
        count,
        lockedUntil: count >= MAX_ATTEMPTS ? now + LOCKOUT_MS : 0,
      });
      return NextResponse.json(
        { error: "Invalid username or PIN." },
        { status: 401 }
      );
    }

    if (!stored.isActive) {
      return NextResponse.json(
        { error: "This user account has been suspended by the Primary Admin." },
        { status: 403 }
      );
    }

    loginFailures.delete(ip);
    const safeUser = toSafeUser(stored);
    const token = await signSessionToken(safeUser.id);
    const res = NextResponse.json({ success: true, user: safeUser });
    setSessionCookie(res, token);
    return res;
  } catch (err) {
    if (err instanceof AdminAuthError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    console.error("Auth POST error:", err);
    return NextResponse.json({ error: "Authentication error." }, { status: 500 });
  }
}

// DELETE /api/dlc-hq/auth — Logout
export async function DELETE() {
  const res = NextResponse.json({ success: true });
  res.cookies.set(ADMIN_SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return res;
}

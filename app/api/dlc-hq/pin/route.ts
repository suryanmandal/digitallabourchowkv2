import { NextRequest, NextResponse } from "next/server";
import { AdminAuthError, requireAdminPermission, updateUserPin } from "@/lib/admin-store";

export const dynamic = "force-dynamic";

// POST /api/dlc-hq/pin — Strict rule: ONLY the Primary Admin can change any user's PIN
export async function POST(req: NextRequest) {
  const auth = await requireAdminPermission(undefined, { rootOnly: true });
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const body = await req.json();
    const targetUserId = String(body.targetUserId || auth.user.id).trim();
    const newPin = String(body.newPin || "");

    const updated = await updateUserPin(auth.user, targetUserId, newPin);
    return NextResponse.json({
      success: true,
      message: `PIN updated for ${updated.displayName}.`,
      user: updated,
    });
  } catch (err) {
    if (err instanceof AdminAuthError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    console.error("Update PIN error:", err);
    return NextResponse.json({ error: "Failed changing PIN." }, { status: 500 });
  }
}

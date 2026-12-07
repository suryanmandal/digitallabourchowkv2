import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_USERS_SQL_SCHEMA,
  AdminAuthError,
  createDelegatedUser,
  deleteDelegatedUser,
  listStoredUsers,
  requireAdminPermission,
  toSafeUser,
  updateDelegatedUser,
} from "@/lib/admin-store";

export const dynamic = "force-dynamic";

// GET /api/dlc-hq/users — Root Admin only
export async function GET() {
  const auth = await requireAdminPermission(undefined, { rootOnly: true });
  if ("errorResponse" in auth) return auth.errorResponse;

  const { users, backend } = await listStoredUsers();
  return NextResponse.json({
    success: true,
    users: users.map(toSafeUser),
    storageBackend: backend,
    sqlSchema: backend === "local" ? ADMIN_USERS_SQL_SCHEMA : undefined,
  });
}

// POST /api/dlc-hq/users — Create delegated user with per-user permissions (Root Admin only)
export async function POST(req: NextRequest) {
  const auth = await requireAdminPermission(undefined, { rootOnly: true });
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const body = await req.json();
    const created = await createDelegatedUser(auth.user, {
      username: String(body.username || ""),
      displayName: String(body.displayName || ""),
      pin: String(body.pin || ""),
      permissions: body.permissions,
      isActive: body.isActive !== false,
    });

    return NextResponse.json({ success: true, user: created }, { status: 201 });
  } catch (err) {
    if (err instanceof AdminAuthError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    console.error("Create user error:", err);
    return NextResponse.json({ error: "Failed creating user." }, { status: 500 });
  }
}

// PATCH /api/dlc-hq/users — Update delegated user permissions or active state (Root Admin only)
export async function PATCH(req: NextRequest) {
  const auth = await requireAdminPermission(undefined, { rootOnly: true });
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const body = await req.json();
    const id = String(body.id || "").trim();
    if (!id) {
      return NextResponse.json({ error: "User ID is required." }, { status: 400 });
    }

    const updated = await updateDelegatedUser(auth.user, {
      id,
      displayName: typeof body.displayName === "string" ? body.displayName : undefined,
      permissions: body.permissions,
      isActive: typeof body.isActive === "boolean" ? body.isActive : undefined,
    });

    return NextResponse.json({ success: true, user: updated });
  } catch (err) {
    if (err instanceof AdminAuthError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    console.error("Update user error:", err);
    return NextResponse.json({ error: "Failed updating user." }, { status: 500 });
  }
}

// DELETE /api/dlc-hq/users?id=... — Remove non-root user (Root Admin only; Admin CANNOT be deleted)
export async function DELETE(req: NextRequest) {
  const auth = await requireAdminPermission(undefined, { rootOnly: true });
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const id = new URL(req.url).searchParams.get("id")?.trim();
    if (!id) {
      return NextResponse.json({ error: "User ID query param is required." }, { status: 400 });
    }

    await deleteDelegatedUser(auth.user, id);
    return NextResponse.json({ success: true, deletedId: id });
  } catch (err) {
    if (err instanceof AdminAuthError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    console.error("Delete user error:", err);
    return NextResponse.json({ error: "Failed deleting user." }, { status: 500 });
  }
}

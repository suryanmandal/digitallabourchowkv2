import crypto from "crypto";
import fs from "fs";
import path from "path";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import {
  ALL_PERMISSION_KEYS,
  hasPermission,
  normalizePermissions,
  PermissionKey,
  SafeAdminUser,
} from "@/lib/admin-permissions";
import { ADMIN_SESSION_COOKIE, verifySessionToken } from "@/lib/session-token";

export interface StoredAdminUser extends SafeAdminUser {
  pinHash: string;
}

export class AdminAuthError extends Error {
  status: number;
  constructor(message: string, status = 403) {
    super(message);
    this.status = status;
  }
}

export const ADMIN_USERS_SQL_SCHEMA = `CREATE TABLE IF NOT EXISTS public.admin_users (
  id text PRIMARY KEY,
  username text UNIQUE NOT NULL,
  display_name text NOT NULL,
  pin_hash text NOT NULL,
  is_root_admin boolean NOT NULL DEFAULT false,
  is_active boolean NOT NULL DEFAULT true,
  permissions jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);`;

const LOCAL_FILE = path.join(process.cwd(), "data", "admin-users.json");

export function toSafeUser(user: StoredAdminUser): SafeAdminUser {
  return {
    id: user.id,
    username: user.username,
    displayName: user.displayName,
    isRootAdmin: user.isRootAdmin,
    isActive: user.isActive,
    permissions: user.isRootAdmin ? [...ALL_PERMISSION_KEYS] : normalizePermissions(user.permissions),
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

export function normalizeUsername(raw: string): string {
  return raw.trim().toLowerCase();
}

export function validateUsername(username: string): string | null {
  if (!/^[a-z0-9._@-]{3,64}$/.test(username)) {
    return "Username / email must be 3–64 characters (letters, numbers, ., _, @, -).";
  }
  return null;
}

export function validatePinFormat(pin: string): string | null {
  const clean = pin.trim();
  if (clean.length < 4 || clean.length > 12 || /\s/.test(clean)) {
    return "PIN must be 4–12 non-space characters (4–8 digits recommended).";
  }
  return null;
}

export function hashPin(pin: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(pin.trim(), salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPin(pin: string, storedHash: string): boolean {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  try {
    const keyBuf = Buffer.from(keyHex, "hex");
    const derivedBuf = crypto.scryptSync(pin.trim(), salt, 64);
    if (keyBuf.length !== derivedBuf.length) return false;
    return crypto.timingSafeEqual(keyBuf, derivedBuf);
  } catch {
    return false;
  }
}

function readLocalUsers(): StoredAdminUser[] {
  try {
    if (fs.existsSync(LOCAL_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(LOCAL_FILE, "utf-8"));
      return Array.isArray(parsed) ? parsed : [];
    }
  } catch (err) {
    console.error("Failed reading local admin-users store:", err);
  }
  return [];
}

function writeLocalUsers(users: StoredAdminUser[]): void {
  const dir = path.dirname(LOCAL_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(LOCAL_FILE, JSON.stringify(users, null, 2), "utf-8");
}

function mapSupabaseRow(row: Record<string, unknown>): StoredAdminUser {
  return {
    id: String(row.id),
    username: String(row.username),
    displayName: String(row.display_name || row.username),
    pinHash: String(row.pin_hash),
    isRootAdmin: Boolean(row.is_root_admin),
    isActive: row.is_active !== false,
    permissions: normalizePermissions(row.permissions),
    createdAt: String(row.created_at || new Date().toISOString()),
    updatedAt: row.updated_at ? String(row.updated_at) : undefined,
  };
}

export async function listStoredUsers(): Promise<{
  users: StoredAdminUser[];
  backend: "supabase" | "local";
}> {
  try {
    const { data, error } = await supabaseAdmin
      .from("admin_users")
      .select("*")
      .order("created_at", { ascending: true });

    if (!error && Array.isArray(data)) {
      return { users: data.map(mapSupabaseRow), backend: "supabase" };
    }
  } catch {
    // Table unavailable; use local store
  }
  return { users: readLocalUsers(), backend: "local" };
}

export async function findUserByUsername(username: string): Promise<StoredAdminUser | null> {
  const clean = normalizeUsername(username);
  const { users } = await listStoredUsers();
  return users.find((u) => u.username === clean) || null;
}

export async function findUserById(id: string): Promise<StoredAdminUser | null> {
  const { users } = await listStoredUsers();
  return users.find((u) => u.id === id) || null;
}

export async function needsRootSetup(): Promise<{ needsSetup: boolean; backend: "supabase" | "local" }> {
  const { users, backend } = await listStoredUsers();
  const hasRoot = users.some((u) => u.isRootAdmin);
  return { needsSetup: !hasRoot, backend };
}

export async function bootstrapRootAdmin(input: {
  username: string;
  displayName: string;
  pin: string;
}): Promise<SafeAdminUser> {
  const cleanUser = normalizeUsername(input.username);
  const userErr = validateUsername(cleanUser);
  if (userErr) throw new AdminAuthError(userErr, 400);

  const pinErr = validatePinFormat(input.pin);
  if (pinErr) throw new AdminAuthError(pinErr, 400);

  const cleanName = input.displayName.trim() || "Primary Admin";
  const { users, backend } = await listStoredUsers();
  if (users.some((u) => u.isRootAdmin)) {
    throw new AdminAuthError("Root Admin is already initialized.", 409);
  }

  const now = new Date().toISOString();
  const rootUser: StoredAdminUser = {
    id: "root-admin",
    username: cleanUser,
    displayName: cleanName.slice(0, 60),
    pinHash: hashPin(input.pin),
    isRootAdmin: true,
    isActive: true,
    permissions: [...ALL_PERMISSION_KEYS],
    createdAt: now,
    updatedAt: now,
  };

  if (backend === "supabase") {
    const { error } = await supabaseAdmin.from("admin_users").insert({
      id: rootUser.id,
      username: rootUser.username,
      display_name: rootUser.displayName,
      pin_hash: rootUser.pinHash,
      is_root_admin: true,
      is_active: true,
      permissions: rootUser.permissions,
      created_at: now,
      updated_at: now,
    });
    if (error) {
      throw new AdminAuthError(`Failed saving Root Admin to Supabase: ${error.message}`, 500);
    }
  } else {
    writeLocalUsers([rootUser, ...users]);
  }

  return toSafeUser(rootUser);
}

export async function createDelegatedUser(
  actor: SafeAdminUser,
  input: {
    username: string;
    displayName: string;
    pin: string;
    permissions: unknown;
    isActive?: boolean;
  }
): Promise<SafeAdminUser> {
  if (!actor.isRootAdmin) {
    throw new AdminAuthError("Only the Primary Admin can grant user access.", 403);
  }

  const cleanUser = normalizeUsername(input.username);
  const userErr = validateUsername(cleanUser);
  if (userErr) throw new AdminAuthError(userErr, 400);

  const pinErr = validatePinFormat(input.pin);
  if (pinErr) throw new AdminAuthError(pinErr, 400);

  const cleanName = input.displayName.trim();
  if (cleanName.length < 2 || cleanName.length > 60) {
    throw new AdminAuthError("Display name must be 2–60 characters.", 400);
  }

  const { users, backend } = await listStoredUsers();
  if (users.some((u) => u.username === cleanUser)) {
    throw new AdminAuthError(`User "${cleanUser}" already exists.`, 409);
  }

  const now = new Date().toISOString();
  const newUser: StoredAdminUser = {
    id: `usr-${crypto.randomUUID().slice(0, 8)}`,
    username: cleanUser,
    displayName: cleanName,
    pinHash: hashPin(input.pin),
    isRootAdmin: false, // Hard invariant: cannot create a second Root Admin
    isActive: input.isActive !== false,
    permissions: normalizePermissions(input.permissions),
    createdAt: now,
    updatedAt: now,
  };

  if (backend === "supabase") {
    const { error } = await supabaseAdmin.from("admin_users").insert({
      id: newUser.id,
      username: newUser.username,
      display_name: newUser.displayName,
      pin_hash: newUser.pinHash,
      is_root_admin: false,
      is_active: newUser.isActive,
      permissions: newUser.permissions,
      created_at: now,
      updated_at: now,
    });
    if (error) {
      throw new AdminAuthError(`Failed creating user in Supabase: ${error.message}`, 500);
    }
  } else {
    writeLocalUsers([...users, newUser]);
  }

  return toSafeUser(newUser);
}

export async function updateDelegatedUser(
  actor: SafeAdminUser,
  input: {
    id: string;
    displayName?: string;
    permissions?: unknown;
    isActive?: boolean;
  }
): Promise<SafeAdminUser> {
  if (!actor.isRootAdmin) {
    throw new AdminAuthError("Only the Primary Admin can modify user access.", 403);
  }

  const { users, backend } = await listStoredUsers();
  const idx = users.findIndex((u) => u.id === input.id);
  if (idx === -1) {
    throw new AdminAuthError("User not found.", 404);
  }

  const target = users[idx];
  if (target.isRootAdmin) {
    if (input.isActive === false) {
      throw new AdminAuthError("Primary Admin account cannot be deactivated.", 403);
    }
    if (input.permissions !== undefined) {
      throw new AdminAuthError("Primary Admin retains full permissions and cannot be restricted.", 403);
    }
  }

  const now = new Date().toISOString();
  const updated: StoredAdminUser = {
    ...target,
    displayName: input.displayName ? input.displayName.trim().slice(0, 60) : target.displayName,
    isActive: target.isRootAdmin ? true : input.isActive ?? target.isActive,
    permissions: target.isRootAdmin
      ? [...ALL_PERMISSION_KEYS]
      : input.permissions !== undefined
        ? normalizePermissions(input.permissions)
        : target.permissions,
    updatedAt: now,
  };

  if (backend === "supabase") {
    const { error } = await supabaseAdmin
      .from("admin_users")
      .update({
        display_name: updated.displayName,
        is_active: updated.isActive,
        permissions: updated.permissions,
        updated_at: now,
      })
      .eq("id", updated.id);
    if (error) {
      throw new AdminAuthError(`Failed updating user in Supabase: ${error.message}`, 500);
    }
  } else {
    users[idx] = updated;
    writeLocalUsers(users);
  }

  return toSafeUser(updated);
}

export async function updateUserPin(
  actor: SafeAdminUser,
  targetUserId: string,
  newPin: string
): Promise<SafeAdminUser> {
  if (!actor.isRootAdmin) {
    throw new AdminAuthError("Only the Primary Admin can change PINs.", 403);
  }

  const pinErr = validatePinFormat(newPin);
  if (pinErr) throw new AdminAuthError(pinErr, 400);

  const { users, backend } = await listStoredUsers();
  const idx = users.findIndex((u) => u.id === targetUserId);
  if (idx === -1) {
    throw new AdminAuthError("User not found.", 404);
  }

  const now = new Date().toISOString();
  const newHash = hashPin(newPin);

  if (backend === "supabase") {
    const { error } = await supabaseAdmin
      .from("admin_users")
      .update({ pin_hash: newHash, updated_at: now })
      .eq("id", targetUserId);
    if (error) {
      throw new AdminAuthError(`Failed updating PIN in Supabase: ${error.message}`, 500);
    }
  } else {
    users[idx] = { ...users[idx], pinHash: newHash, updatedAt: now };
    writeLocalUsers(users);
  }

  return toSafeUser(users[idx]);
}

export async function deleteDelegatedUser(actor: SafeAdminUser, targetUserId: string): Promise<void> {
  if (!actor.isRootAdmin) {
    throw new AdminAuthError("Only the Primary Admin can remove users.", 403);
  }

  const { users, backend } = await listStoredUsers();
  const target = users.find((u) => u.id === targetUserId);
  if (!target) {
    throw new AdminAuthError("User not found.", 404);
  }

  // Hard invariant: Admin can NEVER be deleted
  if (target.isRootAdmin || target.id === "root-admin") {
    throw new AdminAuthError("Primary Admin account is protected and cannot be deleted.", 403);
  }

  if (backend === "supabase") {
    const { error } = await supabaseAdmin.from("admin_users").delete().eq("id", targetUserId);
    if (error) {
      throw new AdminAuthError(`Failed deleting user in Supabase: ${error.message}`, 500);
    }
  } else {
    writeLocalUsers(users.filter((u) => u.id !== targetUserId));
  }
}

export async function getAuthenticatedAdminUser(): Promise<SafeAdminUser | null> {
  try {
    const cookieStore = await cookies();
    const rawToken = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
    const payload = await verifySessionToken(rawToken);
    if (!payload?.uid) return null;

    const freshUser = await findUserById(payload.uid);
    if (!freshUser || !freshUser.isActive) return null;
    return toSafeUser(freshUser);
  } catch {
    return null;
  }
}

export async function requireAdminPermission(
  permission?: PermissionKey,
  options?: { rootOnly?: boolean }
): Promise<{ user: SafeAdminUser } | { errorResponse: NextResponse }> {
  const user = await getAuthenticatedAdminUser();
  if (!user) {
    return {
      errorResponse: NextResponse.json(
        { error: "Authentication required. Please sign in to DLC HQ." },
        { status: 401 }
      ),
    };
  }

  if (options?.rootOnly && !user.isRootAdmin) {
    return {
      errorResponse: NextResponse.json(
        { error: "Forbidden. Only the Primary Admin can perform this action." },
        { status: 403 }
      ),
    };
  }

  if (permission && !hasPermission(user, permission)) {
    return {
      errorResponse: NextResponse.json(
        { error: `Forbidden. You do not have "${permission}" permission.` },
        { status: 403 }
      ),
    };
  }

  return { user };
}

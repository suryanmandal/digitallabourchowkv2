export type PermissionKey = "overview" | "inquiries" | "blogs" | "event_banner";

export interface PermissionMeta {
  key: PermissionKey;
  label: string;
  description: string;
  href: string;
}

export const ADMIN_PERMISSIONS: PermissionMeta[] = [
  {
    key: "overview",
    label: "Dashboard Overview",
    description: "View control-center summary metrics and recent activity snapshots.",
    href: "/dlc-hq",
  },
  {
    key: "inquiries",
    label: "Leads & Inquiries",
    description: "View contractor callbacks, search inquiries, and export CSV lead lists.",
    href: "/dlc-hq/inquiries",
  },
  {
    key: "blogs",
    label: "Blog & Web Stories",
    description: "Create, edit, delete, and upload cover media for Blog Posts & Featured Stories.",
    href: "/dlc-hq/blogs",
  },
  {
    key: "event_banner",
    label: "Upcoming Event Banner",
    description: "Configure the live event countdown announcement banner displayed on blogs.",
    href: "/dlc-hq/event-banner",
  },
];

export const ALL_PERMISSION_KEYS: PermissionKey[] = ADMIN_PERMISSIONS.map((p) => p.key);

export interface SafeAdminUser {
  id: string;
  username: string;
  displayName: string;
  isRootAdmin: boolean;
  isActive: boolean;
  permissions: PermissionKey[];
  createdAt: string;
  updatedAt?: string;
}

export function normalizePermissions(input: unknown): PermissionKey[] {
  if (!Array.isArray(input)) return [];
  const validSet = new Set<string>(ALL_PERMISSION_KEYS);
  return Array.from(
    new Set(input.filter((item): item is PermissionKey => typeof item === "string" && validSet.has(item)))
  );
}

export function hasPermission(user: SafeAdminUser | null | undefined, permission: PermissionKey): boolean {
  if (!user || !user.isActive) return false;
  if (user.isRootAdmin) return true;
  return user.permissions.includes(permission);
}

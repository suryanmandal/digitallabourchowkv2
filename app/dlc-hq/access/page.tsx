"use client";

import React, { useEffect, useState } from "react";
import {
  ShieldAlert,
  UserPlus,
  KeyRound,
  Trash2,
  Check,
  Lock,
  ShieldCheck,
  Database,
  Copy,
  AlertCircle,
  X,
} from "lucide-react";
import {
  ADMIN_PERMISSIONS,
  PermissionKey,
  SafeAdminUser,
} from "@/lib/admin-permissions";
import { AdminTableSkeleton } from "@/components/ui/Skeleton";

export default function AdminAccessControlPage() {
  const [users, setUsers] = useState<SafeAdminUser[]>([]);
  const [storageBackend, setStorageBackend] = useState<"supabase" | "local">("supabase");
  const [sqlSchema, setSqlSchema] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
  const [copiedSql, setCopiedSql] = useState(false);

  // Create user state
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState("");
  const [newUsername, setNewUsername] = useState("");
  const [newPin, setNewPin] = useState("");
  const [newPerms, setNewPerms] = useState<PermissionKey[]>(["overview"]);
  const [creating, setCreating] = useState(false);

  // Change PIN modal state
  const [pinTarget, setPinTarget] = useState<SafeAdminUser | null>(null);
  const [pinValue, setPinValue] = useState("");
  const [pinSaving, setPinSaving] = useState(false);

  const loadUsers = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/dlc-hq/users", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to load users.");
        return;
      }
      setUsers(data.users || []);
      setStorageBackend(data.storageBackend || "local");
      setSqlSchema(data.sqlSchema || "");
    } catch {
      setError("Network error loading access control settings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const flash = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(""), 4000);
  };

  const toggleCreatePerm = (perm: PermissionKey) => {
    setNewPerms((prev) =>
      prev.includes(perm) ? prev.filter((p) => p !== perm) : [...prev, perm]
    );
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setCreating(true);
    try {
      const res = await fetch("/api/dlc-hq/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          displayName: newName,
          username: newUsername,
          pin: newPin,
          permissions: newPerms,
          isActive: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not create user.");
        return;
      }
      setNewName("");
      setNewUsername("");
      setNewPin("");
      setNewPerms(["overview"]);
      setShowCreate(false);
      await loadUsers();
      flash(`Created user "${data.user.displayName}" with ${data.user.permissions.length} tab permission(s).`);
    } finally {
      setCreating(false);
    }
  };

  const handleToggleUserPerm = async (user: SafeAdminUser, perm: PermissionKey) => {
    if (user.isRootAdmin) return;
    setError("");
    const updatedPerms = user.permissions.includes(perm)
      ? user.permissions.filter((p) => p !== perm)
      : [...user.permissions, perm];

    const res = await fetch("/api/dlc-hq/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: user.id, permissions: updatedPerms }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Failed updating permissions.");
      return;
    }
    setUsers((prev) => prev.map((u) => (u.id === user.id ? data.user : u)));
    flash(`Updated permissions for ${user.displayName}.`);
  };

  const handleToggleActive = async (user: SafeAdminUser) => {
    if (user.isRootAdmin) return;
    setError("");
    const res = await fetch("/api/dlc-hq/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: user.id, isActive: !user.isActive }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Failed updating user status.");
      return;
    }
    setUsers((prev) => prev.map((u) => (u.id === user.id ? data.user : u)));
    flash(`${user.displayName} is now ${data.user.isActive ? "Active" : "Suspended"}.`);
  };

  const handleDeleteUser = async (user: SafeAdminUser) => {
    if (user.isRootAdmin) return;
    if (!confirm(`Delete user "${user.displayName}" (${user.username})? This revokes their access immediately.`)) {
      return;
    }
    setError("");
    const res = await fetch(`/api/dlc-hq/users?id=${encodeURIComponent(user.id)}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Failed deleting user.");
      return;
    }
    setUsers((prev) => prev.filter((u) => u.id !== user.id));
    flash(`Removed user "${user.displayName}".`);
  };

  const handleSavePin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pinTarget) return;
    setError("");
    setPinSaving(true);
    try {
      const res = await fetch("/api/dlc-hq/pin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ targetUserId: pinTarget.id, newPin: pinValue }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed changing PIN.");
        return;
      }
      flash(data.message || "PIN updated.");
      setPinTarget(null);
      setPinValue("");
    } finally {
      setPinSaving(false);
    }
  };

  return (
    <div className="p-6 sm:p-8 lg:p-10 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
            Root Admin Exclusive
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1">
            User-Based Access &amp; PIN Control
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Assign exact feature permissions per user (not coarse roles). Only Primary Admin can change PINs or grant access, and Primary Admin cannot be deleted.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreate((v) => !v)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2120EA] hover:bg-[#1A1ABB] text-white text-xs font-bold shadow-lg shadow-[#2120EA]/25 transition cursor-pointer shrink-0"
        >
          <UserPlus className="w-4 h-4" />
          <span>{showCreate ? "Close Form" : "+ Grant Access to User"}</span>
        </button>
      </div>

      {/* Policy Guardrails Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3.5 rounded-xl bg-[#0F172A] border border-slate-800 flex items-center gap-3 text-xs">
          <ShieldCheck className="w-5 h-5 text-[#00CA98] shrink-0" />
          <div>
            <div className="font-bold text-white">User-Based Grants</div>
            <div className="text-slate-400">Toggle individual tabs per user account</div>
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-[#0F172A] border border-slate-800 flex items-center gap-3 text-xs">
          <KeyRound className="w-5 h-5 text-amber-400 shrink-0" />
          <div>
            <div className="font-bold text-white">Admin-Only PIN Control</div>
            <div className="text-slate-400">Delegated users cannot change any PIN</div>
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-[#0F172A] border border-slate-800 flex items-center gap-3 text-xs">
          <Lock className="w-5 h-5 text-[#00A2FF] shrink-0" />
          <div>
            <div className="font-bold text-white">Immutable Root Admin</div>
            <div className="text-slate-400">Protected from deletion &amp; lockout</div>
          </div>
        </div>
      </div>

      {statusMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300 flex items-center gap-2">
          <Check className="w-4 h-4 text-[#00CA98]" />
          <span>{statusMsg}</span>
        </div>
      )}

      {error && (
        <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-[#FF0008]" />
          <span>{error}</span>
        </div>
      )}

      {/* Optional Production Supabase Migration Notice */}
      {storageBackend === "local" && sqlSchema && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
              <Database className="w-4 h-4" />
              <span>Local Store Active — Create `admin_users` Table in Supabase for Vercel Production Persistence</span>
            </div>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(sqlSchema);
                setCopiedSql(true);
                setTimeout(() => setCopiedSql(false), 2500);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 text-[11px] font-bold transition cursor-pointer"
            >
              <Copy className="w-3 h-3" />
              {copiedSql ? "SQL Copied!" : "Copy SQL"}
            </button>
          </div>
          <pre className="text-[11px] font-mono text-slate-300 bg-slate-950/70 p-3 rounded-xl overflow-x-auto border border-slate-800">
            {sqlSchema}
          </pre>
        </div>
      )}

      {/* Add User Form */}
      {showCreate && (
        <form
          onSubmit={handleCreateUser}
          className="p-6 rounded-2xl bg-[#0F172A] border border-[#2120EA]/40 space-y-5"
        >
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <UserPlus className="w-4 h-4 text-blue-400" />
            Create User &amp; Assign Explicit Tab Permissions
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">Display Name</label>
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Riya (Leads Ops)"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-[#2120EA]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">Username / Email</label>
              <input
                type="text"
                required
                value={newUsername}
                onChange={(e) => setNewUsername(e.target.value)}
                placeholder="e.g. riya@dlc.in"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-[#2120EA]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">Assign Login PIN (4–12 chars)</label>
              <input
                type="password"
                required
                value={newPin}
                onChange={(e) => setNewPin(e.target.value)}
                placeholder="e.g. 482910"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-[#2120EA]"
              />
            </div>
          </div>

          <div>
            <div className="text-xs font-bold text-slate-300 mb-2">
              Allowed Admin Tabs &amp; Capabilities for this User:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {ADMIN_PERMISSIONS.map((perm) => {
                const checked = newPerms.includes(perm.key);
                return (
                  <button
                    key={perm.key}
                    type="button"
                    onClick={() => toggleCreatePerm(perm.key)}
                    className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                      checked
                        ? "bg-[#2120EA]/20 border-[#2120EA] text-white"
                        : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span>{perm.label}</span>
                      <span
                        className={`w-4 h-4 rounded flex items-center justify-center ${
                          checked ? "bg-[#2120EA] text-white" : "bg-slate-800"
                        }`}
                      >
                        {checked && <Check className="w-3 h-3" />}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 leading-snug">{perm.description}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowCreate(false)}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={creating}
              className="px-5 py-2 rounded-xl bg-[#2120EA] hover:bg-[#1A1ABB] text-white text-xs font-bold cursor-pointer"
            >
              {creating ? "Creating..." : "Create User & Grant Access"}
            </button>
          </div>
        </form>
      )}

      {/* Users List */}
      <div className="space-y-4">
        {loading ? (
          <div className="rounded-2xl bg-[#0F172A] border border-slate-800 overflow-hidden">
            <AdminTableSkeleton rows={4} />
          </div>
        ) : (
          users.map((u) => (
            <div
              key={u.id}
              className={`p-5 rounded-2xl bg-[#0F172A] border transition ${
                u.isRootAdmin ? "border-amber-500/40" : "border-slate-800"
              }`}
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-800/80">
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm shrink-0 ${
                      u.isRootAdmin
                        ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                        : "bg-blue-500/15 text-blue-300 border border-blue-500/25"
                    }`}
                  >
                    {u.displayName.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-white text-sm">{u.displayName}</span>
                      {u.isRootAdmin ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 text-[10px] font-bold">
                          <Lock className="w-2.5 h-2.5" /> Protected Root Admin (Cannot Be Deleted)
                        </span>
                      ) : (
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                            u.isActive
                              ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/30"
                              : "bg-red-500/10 text-red-300 border-red-500/30"
                          }`}
                        >
                          {u.isActive ? "Active Access" : "Suspended"}
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-mono text-slate-400 mt-0.5">{u.username}</div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setPinTarget(u);
                      setPinValue("");
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-bold border border-slate-700 transition cursor-pointer"
                  >
                    <KeyRound className="w-3.5 h-3.5" />
                    Change PIN
                  </button>

                  {!u.isRootAdmin && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleToggleActive(u)}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition cursor-pointer"
                      >
                        {u.isActive ? "Suspend" : "Activate"}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteUser(u)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-300 text-xs font-bold border border-red-500/30 transition cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Per-user granular permission toggles */}
              <div className="pt-4">
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-2.5">
                  Per-User Feature Permissions
                </div>
                <div className="flex flex-wrap gap-2">
                  {ADMIN_PERMISSIONS.map((perm) => {
                    const granted = u.isRootAdmin || u.permissions.includes(perm.key);
                    return (
                      <button
                        key={perm.key}
                        type="button"
                        disabled={u.isRootAdmin}
                        onClick={() => handleToggleUserPerm(u, perm.key)}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                          u.isRootAdmin ? "cursor-not-allowed opacity-90" : "cursor-pointer"
                        } ${
                          granted
                            ? "bg-[#2120EA]/20 text-white border-[#2120EA]/60"
                            : "bg-slate-900 text-slate-500 border-slate-800 hover:text-slate-300"
                        }`}
                      >
                        <span
                          className={`w-3.5 h-3.5 rounded flex items-center justify-center ${
                            granted ? "bg-[#00CA98] text-[#1E1926]" : "bg-slate-800"
                          }`}
                        >
                          {granted && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                        </span>
                        <span>{perm.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Change PIN Modal */}
      {pinTarget && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPinTarget(null)}
        >
          <form
            onSubmit={handleSavePin}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl bg-[#0F172A] border border-slate-700 p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <ShieldAlert className="w-4 h-4 text-amber-400" />
                Change Access PIN
              </div>
              <button
                type="button"
                onClick={() => setPinTarget(null)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-400">
              Setting a new PIN for <strong className="text-white">{pinTarget.displayName}</strong> ({pinTarget.username}).
            </p>
            <input
              type="password"
              required
              autoFocus
              value={pinValue}
              onChange={(e) => setPinValue(e.target.value)}
              placeholder="Enter new 4–12 char PIN"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-[#2120EA]"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setPinTarget(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={pinSaving}
                className="px-4 py-2 rounded-xl bg-[#2120EA] hover:bg-[#1A1ABB] text-white text-xs font-bold cursor-pointer"
              >
                {pinSaving ? "Updating..." : "Save New PIN"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

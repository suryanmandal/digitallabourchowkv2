"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  ExternalLink,
  Menu,
  X,
  Sparkles,
  BookOpen,
  ArrowLeft,
  Flame,
  Calendar,
  PhoneCall,
  ShieldCheck,
  LogOut,
  Lock,
} from "lucide-react";
import {
  ADMIN_PERMISSIONS,
  hasPermission,
  PermissionKey,
  SafeAdminUser,
} from "@/lib/admin-permissions";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authUser, setAuthUser] = useState<SafeAdminUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  const isLoginRoute = pathname === "/dlc-hq/login";

  useEffect(() => {
    if (isLoginRoute) {
      setAuthLoading(false);
      return;
    }

    let cancelled = false;
    setAuthLoading(true);
    fetch("/api/dlc-hq/auth", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        if (!data.authenticated || !data.user) {
          router.replace(`/dlc-hq/login?next=${encodeURIComponent(pathname)}`);
          return;
        }
        setAuthUser(data.user);
      })
      .catch(() => {
        if (!cancelled) {
          router.replace(`/dlc-hq/login?next=${encodeURIComponent(pathname)}`);
        }
      })
      .finally(() => {
        if (!cancelled) setAuthLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isLoginRoute, pathname, router]);

  if (isLoginRoute) {
    return <>{children}</>;
  }

  if (authLoading || !authUser) {
    return (
      <div className="min-h-screen w-full bg-[#080C14] text-slate-300 flex items-center justify-center p-6">
        <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
          Authorizing User Session...
        </div>
      </div>
    );
  }

  const handleLogout = async () => {
    await fetch("/api/dlc-hq/auth", { method: "DELETE" });
    router.replace("/dlc-hq/login");
    router.refresh();
  };

  const navItems: Array<{
    name: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
    active: boolean;
    permission?: PermissionKey;
    rootOnly?: boolean;
  }> = [
    {
      name: "Dashboard Overview",
      href: "/dlc-hq",
      icon: LayoutDashboard,
      active: pathname === "/dlc-hq",
      permission: "overview",
    },
    {
      name: "Leads & Inquiries",
      href: "/dlc-hq/inquiries",
      icon: PhoneCall,
      active: pathname.startsWith("/dlc-hq/inquiries"),
      permission: "inquiries",
    },
    {
      name: "Blog Management",
      href: "/dlc-hq/blogs",
      icon: FileText,
      active: pathname.startsWith("/dlc-hq/blogs"),
      permission: "blogs",
    },
    {
      name: "Upcoming Event Banner",
      href: "/dlc-hq/event-banner",
      icon: Calendar,
      active: pathname.startsWith("/dlc-hq/event-banner"),
      permission: "event_banner",
    },
    {
      name: "User Access & PIN",
      href: "/dlc-hq/access",
      icon: ShieldCheck,
      active: pathname.startsWith("/dlc-hq/access"),
      rootOnly: true,
    },
  ];

  const visibleNavItems = navItems.filter((item) => {
    if (item.rootOnly) return authUser.isRootAdmin;
    if (item.permission) return hasPermission(authUser, item.permission);
    return true;
  });

  // Route-level authorization check
  const routeAuthorized = (() => {
    if (pathname.startsWith("/dlc-hq/access")) return authUser.isRootAdmin;
    if (pathname.startsWith("/dlc-hq/inquiries")) return hasPermission(authUser, "inquiries");
    if (pathname.startsWith("/dlc-hq/blogs")) return hasPermission(authUser, "blogs");
    if (pathname.startsWith("/dlc-hq/event-banner")) return hasPermission(authUser, "event_banner");
    if (pathname === "/dlc-hq") return hasPermission(authUser, "overview");
    return true;
  })();

  const allowedRoutes = ADMIN_PERMISSIONS.filter((p) => hasPermission(authUser, p.key));

  return (
    <div className="flex flex-col lg:flex-row min-h-screen w-full bg-[#0B0F19] text-slate-100 font-sans">
      {/* Mobile Top App Bar (z-30 stays below global Header z-50) */}
      <div className="lg:hidden flex items-center justify-between px-5 py-3.5 bg-[#0F172A] border-b border-slate-800 sticky top-[96px] sm:top-[112px] z-30">
        <Link href="/dlc-hq" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#2120EA] flex items-center justify-center font-black text-white text-xs">
            DLC
          </div>
          <div className="text-sm font-black tracking-tight flex items-center gap-1.5">
            <span>DLC HQ</span>
            <span className="text-[10px] bg-blue-600/30 text-blue-400 border border-blue-500/30 px-1.5 py-0.5 rounded font-mono font-bold uppercase">
              {authUser.isRootAdmin ? "Root" : "User"}
            </span>
          </div>
        </Link>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar for Desktop & Mobile Overlay (always stays beneath Header z-50) */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 pt-28 lg:pt-0 w-72 bg-[#0F172A] border-r border-slate-800/80 flex flex-col justify-between transition-transform duration-300 lg:static lg:z-10 lg:transform-none lg:transition-none ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6">
          {/* Logo & Active Session User */}
          <div className="flex items-center justify-between pb-6 border-b border-slate-800">
            <Link href={visibleNavItems[0]?.href || "/dlc-hq"} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#2120EA] shadow-lg shadow-blue-600/25 flex items-center justify-center text-white font-black text-sm">
                DLC
              </div>
              <div className="min-w-0">
                <div className="font-extrabold text-sm tracking-tight leading-tight flex items-center gap-1.5 truncate">
                  <span className="truncate">{authUser.displayName}</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                </div>
                <div className="text-[11px] text-slate-400 font-mono truncate">
                  {authUser.isRootAdmin ? "Primary Admin (Protected)" : authUser.username}
                </div>
              </div>
            </Link>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden p-1.5 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Main Navigation (Filtered Per User) */}
          <nav className="mt-6 space-y-1.5">
            <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 px-3 mb-2">
              Granted Access
            </div>

            {visibleNavItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-xs transition-all ${
                    item.active
                      ? "bg-[#2120EA] text-white shadow-md shadow-blue-600/20 font-bold"
                      : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/60"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.name}</span>
                </Link>
              );
            })}

            {hasPermission(authUser, "blogs") && (
              <>
                <div className="pt-5 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 px-3 mb-2">
                  Quick Shortcuts
                </div>

                <Link
                  href="/dlc-hq/blogs?tab=story"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs text-amber-400/90 hover:text-amber-300 hover:bg-amber-500/10 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>★ Featured Stories</span>
                </Link>

                <Link
                  href="/dlc-hq/blogs?tab=post"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs text-sky-400/90 hover:text-sky-300 hover:bg-sky-500/10 transition-colors"
                >
                  <Flame className="w-3.5 h-3.5" />
                  <span>📋 The Latest Posts</span>
                </Link>
              </>
            )}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-6 border-t border-slate-800/80 space-y-2.5">
          <Link
            href="/blog"
            target="_blank"
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-800/70 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold transition"
          >
            <span className="flex items-center gap-2">
              <BookOpen className="w-3.5 h-3.5 text-blue-400" />
              View Live Blog
            </span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold text-red-300 hover:text-white hover:bg-red-500/15 transition cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>

          <Link
            href="/"
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-400 hover:text-white transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to DLC Website</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 w-full overflow-x-hidden min-h-screen bg-[#080C14]">
        {routeAuthorized ? (
          children
        ) : (
          <div className="min-h-[60vh] flex items-center justify-center p-6">
            <div className="max-w-md w-full rounded-2xl bg-[#0F172A] border border-red-500/30 p-7 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-red-500/15 text-red-400 flex items-center justify-center mx-auto border border-red-500/30">
                <Lock className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-black text-white">403 — Access Not Granted</h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                Your user account (<strong className="text-slate-200">{authUser.username}</strong>) does not have permission for this tab. Ask the Primary Admin to grant access.
              </p>
              {allowedRoutes.length > 0 && (
                <div className="pt-2 flex flex-wrap justify-center gap-2">
                  {allowedRoutes.map((p) => (
                    <Link
                      key={p.key}
                      href={p.href}
                      className="px-3.5 py-2 rounded-xl bg-[#2120EA] hover:bg-[#1A1ABB] text-white text-xs font-bold transition"
                    >
                      Go to {p.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

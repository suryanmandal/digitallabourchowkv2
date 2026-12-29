"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  FileText,
  Sparkles,
  Flame,
  PlusCircle,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  BookOpen,
  PhoneCall,
  ShieldCheck,
  Activity,
} from "lucide-react";
import { BlogPost } from "@/lib/content-types";
import { hasPermission, SafeAdminUser } from "@/lib/admin-permissions";
import type { LatencySummary } from "@/lib/latency-tracker";
import { AdminCardsSkeleton, AdminTableSkeleton } from "@/components/ui/Skeleton";

interface LeadPreview {
  id: string;
  name: string;
  phone: string;
  type: string;
  trade?: string | null;
  headcount?: string | null;
  city?: string | null;
  source?: string | null;
}

export default function AdminDashboardPage() {
  const [authUser, setAuthUser] = useState<SafeAdminUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [leads, setLeads] = useState<LeadPreview[]>([]);
  const [totalLeads, setTotalLeads] = useState(0);
  const [leadSource, setLeadSource] = useState<string>("supabase");
  const [latencySummary, setLatencySummary] = useState<LatencySummary | null>(null);

  useEffect(() => {
    fetch("/api/dlc-hq/auth", { cache: "no-store" })
      .then((res) => res.json())
      .then((authData) => {
        const user: SafeAdminUser | null = authData.user || null;
        setAuthUser(user);
        if (!user) return;

        const tasks: Promise<void>[] = [];

        if (hasPermission(user, "blogs") || hasPermission(user, "overview")) {
          tasks.push(
            fetch("/api/blogs?status=all", { cache: "no-store" })
              .then((res) => res.json())
              .then((d) => {
                if (d.blogs) setBlogs(d.blogs);
              })
              .catch(() => {})
          );
        }

        if (hasPermission(user, "inquiries")) {
          tasks.push(
            fetch("/api/contact?page=1&limit=5", { cache: "no-store" })
              .then((res) => res.json())
              .then((d) => {
                if (d.inquiries) {
                  setLeads(d.inquiries);
                  setTotalLeads(typeof d.total === "number" ? d.total : d.inquiries.length);
                  setLeadSource(d.source || "supabase");
                }
              })
              .catch(() => {})
          );
        }

        if (hasPermission(user, "overview")) {
          tasks.push(
            fetch("/api/dlc-hq/latency", { cache: "no-store" })
              .then((res) => res.json())
              .then((d) => {
                if (d.summary) setLatencySummary(d.summary);
              })
              .catch(() => {})
          );
        }

        return Promise.all(tasks).then(() => undefined);
      })
      .finally(() => setLoading(false));
  }, []);

  const canBlogs = hasPermission(authUser, "blogs");
  const canInquiries = hasPermission(authUser, "inquiries");
  const totalStories = blogs.filter((b) => b.postType === "story").length;
  const totalPosts = blogs.filter((b) => b.postType === "post").length;

  return (
    <div className="p-6 sm:p-8 lg:p-10 max-w-7xl mx-auto space-y-8">
      {/* Top Welcome & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-400">
            Control Center
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1">
            DLC Operations &amp; Content Hub
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Signed in as <strong className="text-slate-200">{authUser?.displayName || "Admin"}</strong> — workspace dynamically reflects your user-based permissions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {authUser?.isRootAdmin && (
            <Link
              href="/dlc-hq/access"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 font-bold text-xs transition"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Users &amp; PIN Control</span>
            </Link>
          )}

          {canBlogs && (
            <>
              <Link
                href="/dlc-hq/blogs?create=story"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition-all active:scale-95"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>+ New Featured Story</span>
              </Link>

              <Link
                href="/dlc-hq/blogs?create=post"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2120EA] hover:bg-[#1A1ABB] text-white font-bold text-xs shadow-lg shadow-[#2120EA]/25 transition-all active:scale-95"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>+ New Post (Latest)</span>
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Metric Cards Row */}
      {loading ? (
        <AdminCardsSkeleton count={4} />
      ) : (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="p-5 rounded-2xl bg-[#0F172A] border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-mono font-semibold uppercase text-slate-400">
              Total Articles
            </span>
            <div className="text-2xl sm:text-3xl font-black text-white mt-1">
              {blogs.length}
            </div>
            <span className="text-[11px] text-emerald-400 flex items-center gap-1 mt-1 font-medium">
              <CheckCircle2 className="w-3 h-3" /> All Live &amp; Synced
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center">
            <FileText className="w-6 h-6" />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#0F172A] border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-mono font-semibold uppercase text-slate-400">
              Featured Stories
            </span>
            <div className="text-2xl sm:text-3xl font-black text-amber-400 mt-1">
              {totalStories}
            </div>
            <span className="text-[11px] text-slate-400 mt-1 block">
              Top Carousel / Hero Feed
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center">
            <Sparkles className="w-6 h-6" />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#0F172A] border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-mono font-semibold uppercase text-slate-400">
              The Latest Posts
            </span>
            <div className="text-2xl sm:text-3xl font-black text-sky-400 mt-1">
              {totalPosts}
            </div>
            <span className="text-[11px] text-slate-400 mt-1 block">
              Main Magazine Feed
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center">
            <Flame className="w-6 h-6" />
          </div>
        </div>

        {canInquiries && (
          <div className="p-5 rounded-2xl bg-[#0F172A] border border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-[11px] font-mono font-semibold uppercase text-slate-400">
                Site Callback Leads
              </span>
              <div className="text-2xl sm:text-3xl font-black text-emerald-400 mt-1">
                {totalLeads || leads.length}
              </div>
              <Link
                href="/dlc-hq/inquiries"
                className="text-[11px] text-emerald-300 hover:underline mt-1 block font-medium"
              >
                {leadSource === "supabase" ? "Supabase Live" : "Local Fallback"} → View
              </Link>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <PhoneCall className="w-6 h-6" />
            </div>
          </div>
        )}
      </div>
      )}

      {/* API P95 Latency Telemetry Card */}
      {latencySummary && (
        <div className="p-6 rounded-2xl bg-[#0F172A] border border-slate-800 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyan-400" />
              <h2 className="text-base font-bold text-white">API P95 Latency &amp; SLA Monitor</h2>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
              <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
                P50: <strong className="text-white">{latencySummary.overallP50Ms} ms</strong>
              </span>
              <span
                className={`px-2.5 py-1 rounded-lg border ${
                  latencySummary.overallP95Ms <= 200
                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                    : latencySummary.overallP95Ms <= 500
                    ? "bg-amber-500/10 border-amber-500/30 text-amber-300"
                    : "bg-rose-500/10 border-rose-500/30 text-rose-300"
                }`}
              >
                P95: <strong>{latencySummary.overallP95Ms} ms</strong>
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
                P99: <strong className="text-white">{latencySummary.overallP99Ms} ms</strong>
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-400">
                {latencySummary.totalRequests} reqs
              </span>
            </div>
          </div>

          {latencySummary.routes.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 text-[10px] uppercase font-mono tracking-wider">
                    <th className="py-2.5 px-3">Endpoint</th>
                    <th className="py-2.5 px-3">Samples</th>
                    <th className="py-2.5 px-3">P50</th>
                    <th className="py-2.5 px-3">P95</th>
                    <th className="py-2.5 px-3">P99</th>
                    <th className="py-2.5 px-3">Max</th>
                    <th className="py-2.5 px-3 text-right">5xx Errors</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono text-[11px] text-slate-300">
                  {latencySummary.routes.map((r) => (
                    <tr key={r.route} className="hover:bg-slate-800/30 transition">
                      <td className="py-2.5 px-3 font-bold text-white">{r.route}</td>
                      <td className="py-2.5 px-3 text-slate-400">{r.count}</td>
                      <td className="py-2.5 px-3">{r.p50Ms} ms</td>
                      <td
                        className={`py-2.5 px-3 font-bold ${
                          r.p95Ms <= 200
                            ? "text-emerald-400"
                            : r.p95Ms <= 500
                            ? "text-amber-400"
                            : "text-rose-400"
                        }`}
                      >
                        {r.p95Ms} ms
                      </td>
                      <td className="py-2.5 px-3 text-slate-300">{r.p99Ms} ms</td>
                      <td className="py-2.5 px-3 text-slate-400">{r.maxMs} ms</td>
                      <td className="py-2.5 px-3 text-right">
                        <span className={r.errorCount > 0 ? "text-rose-400 font-bold" : "text-slate-500"}>
                          {r.errorCount}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Recent Site Leads Table (Only rendered if user has "inquiries" grant) */}
      {canInquiries && (
        <div className="p-6 rounded-2xl bg-[#0F172A] border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <PhoneCall className="w-4 h-4 text-emerald-400" />
              <h2 className="text-base font-bold text-white">Recent Callback &amp; Workforce Leads</h2>
            </div>
            <Link
              href="/dlc-hq/inquiries"
              className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
            >
              View All Leads <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {leads.length === 0 ? (
            <p className="text-xs text-slate-400 py-4">No inquiries logged yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 text-[10px] uppercase font-mono tracking-wider">
                    <th className="py-3 px-4">Contact</th>
                    <th className="py-3 px-4">Phone</th>
                    <th className="py-3 px-4">Trade / Headcount</th>
                    <th className="py-3 px-4">City</th>
                    <th className="py-3 px-4">Source</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300">
                  {leads.slice(0, 5).map((l) => (
                    <tr key={l.id} className="hover:bg-slate-800/40 transition">
                      <td className="py-3 px-4 font-bold text-white">
                        {l.name}{" "}
                        <span className="ml-1.5 px-1.5 py-0.5 rounded bg-blue-500/15 text-blue-300 text-[10px]">
                          {l.type}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-mono text-emerald-400 font-bold">+91 {l.phone}</td>
                      <td className="py-3 px-4 text-slate-300">
                        {l.trade || "General"} {l.headcount ? `(${l.headcount})` : ""}
                      </td>
                      <td className="py-3 px-4 text-slate-400">{l.city || "Delhi NCR"}</td>
                      <td className="py-3 px-4 text-slate-400">{l.source || "Website"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Recent Articles Table */}
      <div className="p-6 rounded-2xl bg-[#0F172A] border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-blue-400" />
            <h2 className="text-base font-bold text-white">Live Articles Database</h2>
          </div>
          {canBlogs && (
            <Link
              href="/dlc-hq/blogs"
              className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1"
            >
              Manage All in Blog Tab <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <AdminTableSkeleton rows={5} />
          ) : (
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 text-[10px] uppercase font-mono tracking-wider">
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Title</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {blogs.slice(0, 6).map((b) => (
                <tr key={b.id} className="hover:bg-slate-800/40 transition">
                  <td className="py-3.5 px-4">
                    {b.postType === "story" ? (
                      <span className="px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-400 font-bold border border-amber-500/30 text-[10px]">
                        ★ Story
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-md bg-sky-500/15 text-sky-400 font-bold border border-sky-500/30 text-[10px]">
                        📋 Post
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-white max-w-sm truncate">
                    {b.title}
                  </td>
                  <td className="py-3.5 px-4 text-slate-400">{b.category}</td>
                  <td className="py-3.5 px-4 text-slate-400">{b.date}</td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-semibold border border-emerald-500/20">
                      Published
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right space-x-2">
                    <Link
                      href={`/blog/${b.slug}`}
                      target="_blank"
                      className="text-slate-400 hover:text-white inline-flex items-center gap-1 text-[11px]"
                    >
                      View <ExternalLink className="w-3 h-3" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          )}
        </div>
      </div>
    </div>
  );
}

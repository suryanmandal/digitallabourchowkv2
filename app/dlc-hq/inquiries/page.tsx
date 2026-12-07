"use client";

import React, { useEffect, useState, useMemo } from "react";
import {
  PhoneCall,
  Search,
  RefreshCw,
  Download,
  Database,
  HardDrive,
  MapPin,
  Users,
  Hammer,
  Clock,
} from "lucide-react";

export interface LeadInquiry {
  id: string;
  name: string;
  phone: string;
  formattedPhone?: string;
  email?: string | null;
  type: string;
  trade?: string | null;
  headcount?: string | null;
  city?: string | null;
  message: string;
  source?: string | null;
  created_at?: string;
  createdAt?: string;
}

const LEAD_TYPES = ["All", "Contractor", "General Contractor", "Builder", "Agency", "Worker", "Other"];

function formatDate(iso?: string) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<LeadInquiry[]>([]);
  const [source, setSource] = useState<string>("loading");
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/contact", { cache: "no-store" });
      const data = await res.json();
      if (data.inquiries) {
        setInquiries(data.inquiries);
        setSource(data.source || "supabase");
      }
    } catch (err) {
      console.error("Failed to fetch inquiries:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return inquiries.filter((item) => {
      if (typeFilter !== "All" && item.type !== typeFilter) return false;
      if (!q) return true;
      return (
        item.name?.toLowerCase().includes(q) ||
        item.phone?.toLowerCase().includes(q) ||
        item.city?.toLowerCase().includes(q) ||
        item.trade?.toLowerCase().includes(q) ||
        item.message?.toLowerCase().includes(q) ||
        item.source?.toLowerCase().includes(q)
      );
    });
  }, [inquiries, search, typeFilter]);

  const handleExportCsv = () => {
    const headers = ["Date", "Name", "Phone", "Type", "Trade", "Headcount", "City", "Source", "Message"];
    const escape = (v?: string | null) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows = filtered.map((l) =>
      [
        formatDate(l.created_at || l.createdAt),
        l.name,
        l.phone,
        l.type,
        l.trade,
        l.headcount,
        l.city,
        l.source,
        l.message,
      ]
        .map(escape)
        .join(",")
    );
    const blob = new Blob([[headers.join(","), ...rows].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `dlc-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 sm:p-8 lg:p-10 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-400">
            CRM &amp; Dispatch Queue
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1">
            Leads &amp; Callback Inquiries
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Live workforce inquiries captured from the Home Hero Builder Desk, Floating CTA, and Contact Page.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold border ${
              source === "supabase"
                ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/30"
                : "bg-amber-500/10 text-amber-300 border-amber-500/30"
            }`}
          >
            {source === "supabase" ? <Database className="w-3.5 h-3.5" /> : <HardDrive className="w-3.5 h-3.5" />}
            {source === "supabase" ? "Supabase PostgreSQL" : "Local Fallback JSON"}
          </span>

          <button
            type="button"
            onClick={fetchLeads}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>

          <button
            type="button"
            onClick={handleExportCsv}
            disabled={filtered.length === 0}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2120EA] hover:bg-[#1A1ABB] disabled:opacity-50 text-white text-xs font-bold shadow-lg shadow-[#2120EA]/25 transition cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV ({filtered.length})
          </button>
        </div>
      </div>

      {/* Filters Row */}
      <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search phone, trade, city, name, or message..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0F172A] border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#2120EA]"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {LEAD_TYPES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                typeFilter === t
                  ? "bg-[#2120EA] text-white border-[#2120EA]"
                  : "bg-[#0F172A] text-slate-400 border-slate-800 hover:text-white"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl bg-[#0F172A] border border-slate-800 overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-xs font-mono text-slate-400">
            Loading leads from datastore...
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center space-y-2">
            <PhoneCall className="w-8 h-8 text-slate-600 mx-auto" />
            <p className="text-sm font-bold text-white">No leads matching filter</p>
            <p className="text-xs text-slate-400">
              Submit the Builder &amp; Contractor Desk form or clear your search filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 text-[10px] uppercase font-mono tracking-wider bg-slate-900/60">
                  <th className="py-3.5 px-4">Timestamp</th>
                  <th className="py-3.5 px-4">Contact</th>
                  <th className="py-3.5 px-4">Requirement</th>
                  <th className="py-3.5 px-4">City &amp; Source</th>
                  <th className="py-3.5 px-4">Message / Summary</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {filtered.map((lead) => (
                  <tr key={lead.id} className="hover:bg-slate-800/40 transition align-top">
                    <td className="py-3.5 px-4 whitespace-nowrap text-[11px] text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-500" />
                        {formatDate(lead.created_at || lead.createdAt)}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-white">{lead.name}</div>
                      <a
                        href={`tel:+91${lead.phone}`}
                        className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-mono font-bold text-[11px] mt-0.5"
                      >
                        <PhoneCall className="w-3 h-3" />
                        +91 {lead.phone}
                      </a>
                      <div className="mt-1">
                        <span className="px-2 py-0.5 rounded-md bg-blue-500/15 text-blue-300 border border-blue-500/25 text-[10px] font-bold">
                          {lead.type}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="flex items-center gap-1 text-white font-semibold">
                        <Hammer className="w-3 h-3 text-amber-400" />
                        {lead.trade || "General"}
                      </div>
                      <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-0.5">
                        <Users className="w-3 h-3 text-slate-500" />
                        {lead.headcount ? `${lead.headcount} workers` : "TBD"}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="flex items-center gap-1 text-slate-200 font-medium">
                        <MapPin className="w-3 h-3 text-[#00A2FF]" />
                        {lead.city || "Delhi NCR"}
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">
                        {lead.source || "Website"}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 max-w-xs text-slate-300 leading-relaxed">
                      {lead.message}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, KeyRound, User, Eye, EyeOff, Lock, ArrowRight, AlertCircle } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [nextPath, setNextPath] = useState("/dlc-hq");
  const [checking, setChecking] = useState(true);
  const [needsSetup, setNeedsSetup] = useState(false);

  const [displayName, setDisplayName] = useState("Primary Admin");
  const [username, setUsername] = useState("");
  const [pin, setPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const n = params.get("next");
    if (n && n.startsWith("/dlc-hq")) {
      setNextPath(n);
    }

    fetch("/api/dlc-hq/auth", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (data.authenticated) {
          router.replace(n && n.startsWith("/dlc-hq") ? n : "/dlc-hq");
          return;
        }
        setNeedsSetup(Boolean(data.needsSetup));
      })
      .catch(() => setError("Unable to verify authentication service."))
      .finally(() => setChecking(false));
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (needsSetup && pin.trim() !== confirmPin.trim()) {
      setError("PIN confirmation does not match.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/dlc-hq/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          needsSetup
            ? { action: "setup", displayName, username, pin }
            : { action: "login", username, pin }
        ),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Authentication failed.");
        return;
      }

      router.replace(nextPath);
      router.refresh();
    } catch {
      setError("Network error while connecting to server.");
    } finally {
      setSubmitting(false);
    }
  };

  if (checking) {
    return (
      <div className="min-h-screen w-full bg-[#080C14] text-slate-300 flex items-center justify-center p-6">
        <div className="text-xs font-mono tracking-wider uppercase text-slate-400">
          Verifying Admin Security State...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#080C14] text-slate-100 flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#2120EA]/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#00CA98]/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-md rounded-3xl bg-[#0F172A] border border-slate-800 shadow-2xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-3 pb-5 border-b border-slate-800">
          <div className="w-11 h-11 rounded-xl bg-[#2120EA] flex items-center justify-center text-white shadow-lg shadow-[#2120EA]/30 shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-blue-400">
              {needsSetup ? "First-Time Security Setup" : "Protected Control Center"}
            </span>
            <h1 className="text-xl font-black text-white tracking-tight">
              {needsSetup ? "Initialize Primary Admin" : "DLC HQ Sign In"}
            </h1>
          </div>
        </div>

        {needsSetup && (
          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs text-amber-200 leading-relaxed">
            Create the protected <strong>Primary Admin</strong> account. Only this Admin can change PINs, grant per-user tab access, or manage team members (and cannot be deleted).
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {needsSetup && (
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                Admin Full Name
              </label>
              <input
                type="text"
                required
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Primary Admin"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-[#2120EA]"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">
              Username or Email
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin@digitallabourchowk.com"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#2120EA]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">
              {needsSetup ? "Set Secret PIN (4–12 characters)" : "Access PIN"}
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPin ? "text" : "password"}
                required
                autoComplete="current-password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Enter PIN"
                className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#2120EA]"
              />
              <button
                type="button"
                onClick={() => setShowPin((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                aria-label="Toggle PIN visibility"
              >
                {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {needsSetup && (
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                Confirm Secret PIN
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPin ? "text" : "password"}
                  required
                  value={confirmPin}
                  onChange={(e) => setConfirmPin(e.target.value)}
                  placeholder="Re-enter PIN"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#2120EA]"
                />
              </div>
            </div>
          )}

          {error && (
            <div className="flex items-start gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#FF0008]" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-xl bg-[#2120EA] hover:bg-[#1A1ABB] disabled:opacity-50 text-white font-heading font-bold text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-[#2120EA]/30 flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <span>{submitting ? "Verifying..." : needsSetup ? "Create Admin & Enter" : "Unlock Admin Panel"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

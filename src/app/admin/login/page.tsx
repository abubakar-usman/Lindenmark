"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Lock, AlertCircle } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (res?.error) {
        setError("Invalid administrator credentials.");
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Authentication service error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0D1B2A] px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-[#A9844F]/35 bg-[#16263A] p-8 text-[#F8F7F4] shadow-2xl space-y-6">
        <div className="space-y-3 text-center">
          <Image
            src="/brand/logo-light.svg"
            alt="Lindenmark Advisory Group"
            width={220}
            height={36}
            className="mx-auto h-9 w-auto"
          />
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A9844F]">
            <Lock className="h-3.5 w-3.5" />
            <span>Partner &amp; Admin Desk</span>
          </div>
          <h1 className="text-2xl font-serif">Restricted Portal Sign-In</h1>
          <p className="text-xs text-[#EFECE6]/70">
            Authorized firm administrators only. Public registration is disabled.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block space-y-1 text-xs font-semibold text-[#EFECE6]">
            <span>Admin Email</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@lindenmarkgroup.com"
              className="w-full rounded-lg border border-white/15 bg-[#0D1B2A] px-3.5 py-2.5 text-sm text-white focus:border-[#A9844F] focus:outline-none"
            />
          </label>

          <label className="block space-y-1 text-xs font-semibold text-[#EFECE6]">
            <span>Password</span>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-white/15 bg-[#0D1B2A] px-3.5 py-2.5 text-sm text-white focus:border-[#A9844F] focus:outline-none"
            />
          </label>

          {error && (
            <div className="flex items-center gap-2 rounded-lg border border-red-400/40 bg-red-950/60 px-3 py-2 text-xs text-red-200">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#A9844F] px-4 py-3 text-sm font-semibold text-[#0D1B2A] hover:bg-[#bfa06e] disabled:opacity-60 transition-colors"
          >
            {loading ? "Verifying..." : "Sign In to Partner Portal"}
          </button>
        </form>

        <div className="text-center pt-2 border-t border-white/10">
          <Link href="/" className="text-xs text-[#EFECE6]/70 hover:text-white">
            ← Return to Public Site
          </Link>
        </div>
      </div>
    </div>
  );
}

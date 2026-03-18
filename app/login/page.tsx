"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Mail, Lock, Loader2, ArrowRight, Zap, Shield, Star, CheckCircle2 } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (res.ok) {
        router.push(data.user.role === "ADMIN" ? "/admin" : "/");
      } else {
        setError(data.error || "Invalid credentials. Please try again.");
      }
    } catch {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputBase =
    "w-full px-5 py-4 dark:bg-white/5 bg-white dark:border-white/10 border-neutral-200 border rounded-2xl dark:text-white text-neutral-900 dark:placeholder:text-neutral-600 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all text-sm font-medium";

  return (
    <div className="min-h-screen dark:bg-[#050508] bg-white dark:text-white text-neutral-900 flex">
      {/* Left Panel */}
      <div className="hidden lg:flex flex-col justify-between w-[45%] p-12 bg-linear-to-br from-indigo-600 via-violet-600 to-purple-700 relative overflow-hidden">
        {/* Noise overlay */}
        <div className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.1'/%3E%3C/svg%3E\")",
          }}
        />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-violet-900/40 rounded-full blur-3xl" />

        {/* Logo */}
        <div className="relative flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/20">
            <Zap size={20} className="text-white fill-white" />
          </div>
          <span className="text-white font-extrabold text-xl">RepairKaro</span>
        </div>

        {/* Main content */}
        <div className="relative space-y-6">
          <h2 className="text-4xl font-extrabold text-white leading-tight">
            Your go-to repair<br />service, right at<br />your doorstep.
          </h2>
          <p className="text-white/70 font-light leading-relaxed">
            50,000+ happy customers. Certified technicians. 6-month warranty on every repair.
          </p>
          <div className="space-y-3">
            {["Same-day doorstep service", "Genuine replacement parts", "6-month repair warranty"].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-white/80 text-sm">
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                  <CheckCircle2 size={11} className="text-white" />
                </div>
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial card */}
        <div className="relative p-5 rounded-3xl bg-white/10 backdrop-blur-sm border border-white/20">
          <div className="flex gap-1 mb-3">
            {[1,2,3,4,5].map(i => (
              <Star key={i} size={13} className="text-amber-300 fill-amber-300" />
            ))}
          </div>
          <p className="text-white/80 text-sm italic font-light leading-relaxed mb-4">
            "RepairKaro fixed my iPhone in under 90 minutes. The technician was super professional. Highly recommend!"
          </p>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/30 flex items-center justify-center font-bold text-white text-sm">PS</div>
            <div>
              <p className="text-white font-semibold text-sm">Priya Sharma</p>
              <p className="text-white/50 text-xs">Mumbai, Maharashtra</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <Link href="/" className="flex lg:hidden items-center gap-2.5 mb-10">
            <div className="w-9 h-9 bg-linear-to-br from-indigo-500 to-violet-600 rounded-xl flex items-center justify-center">
              <Zap size={17} className="text-white fill-white" />
            </div>
            <span className="font-extrabold dark:text-white text-neutral-900 text-xl">
              Repair<span className="text-indigo-500">Karo</span>
            </span>
          </Link>

          <div className="mb-10">
            <h1 className="text-3xl font-extrabold dark:text-white text-neutral-900 tracking-tight mb-2">Welcome back 👋</h1>
            <p className="dark:text-neutral-400 text-neutral-500 font-light">
              Sign in to manage your repair bookings
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-sm flex items-start gap-3">
                <div className="w-4 h-4 rounded-full bg-red-500/20 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-[10px] font-black text-red-500">!</span>
                </div>
                {error}
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-semibold dark:text-neutral-300 text-neutral-700 flex items-center gap-2">
                <Mail size={14} className="text-indigo-400" /> Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className={inputBase}
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-semibold dark:text-neutral-300 text-neutral-700 flex items-center gap-2">
                  <Lock size={14} className="text-indigo-400" /> Password
                </label>
                <Link href="/forgot-password" className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">
                  Forgot password?
                </Link>
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={inputBase}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-linear-to-r from-indigo-600 to-violet-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-indigo-500/30 hover:-translate-y-0.5 active:scale-95 transition-all disabled:opacity-70 group"
            >
              {loading ? (
                <Loader2 size={20} className="animate-spin" />
              ) : (
                <>
                  Sign In
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex-1 h-px dark:bg-white/10 bg-neutral-200" />
            <span className="text-xs dark:text-neutral-500 text-neutral-400 font-medium">or</span>
            <div className="flex-1 h-px dark:bg-white/10 bg-neutral-200" />
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm dark:text-neutral-500 text-neutral-400">
              Don&apos;t have an account?{" "}
              <Link href="/register" className="font-bold text-indigo-400 hover:text-indigo-300 transition-colors">
                Create one free →
              </Link>
            </p>
          </div>

          {/* Trust signals */}
          <div className="mt-10 pt-6 border-t dark:border-white/5 border-neutral-100 flex items-center justify-center gap-6">
            <div className="flex items-center gap-1.5 text-xs dark:text-neutral-600 text-neutral-400">
              <Shield size={12} className="text-emerald-400" />
              256-bit SSL
            </div>
            <div className="flex items-center gap-1.5 text-xs dark:text-neutral-600 text-neutral-400">
              <CheckCircle2 size={12} className="text-emerald-400" />
              Secure Login
            </div>
            <div className="flex items-center gap-1.5 text-xs dark:text-neutral-600 text-neutral-400">
              <Star size={12} className="text-amber-400 fill-amber-400" />
              4.9 Rated App
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Mail, Lock, User, Loader2, ArrowRight, Zap, Shield, CheckCircle2 } from "lucide-react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();
      if (res.ok) {
        router.push("/login?registered=true");
      } else {
        setError(data.error || "Registration failed. Please try again.");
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
      <div className="hidden lg:flex flex-col justify-between w-[45%] p-12 bg-linear-to-br from-violet-600 via-indigo-600 to-blue-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.1'/%3E%3C/svg%3E\")",
          }}
        />
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

        <div className="relative flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/20">
            <Zap size={20} className="text-white fill-white" />
          </div>
          <span className="text-white font-extrabold text-xl">RepairKaro</span>
        </div>

        <div className="relative space-y-8">
          <div>
            <h2 className="text-4xl font-extrabold text-white leading-tight mb-4">
              Join 50,000+<br />customers who trust<br />RepairKaro.
            </h2>
            <p className="text-white/70 font-light leading-relaxed">
              Create your free account and get your first repair booked in under 2 minutes.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { value: "50K+", label: "Repairs Done" },
              { value: "4.9★", label: "Avg Rating" },
              { value: "120+", label: "Technicians" },
              { value: "6 Mo.", label: "Warranty" },
            ].map((stat, i) => (
              <div key={i} className="p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15">
                <div className="text-2xl font-extrabold text-white mb-1">{stat.value}</div>
                <div className="text-xs text-white/60 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            {["Free to join, no hidden fees", "Repair tracking in real-time", "Exclusive member discounts"].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-white/80 text-sm">
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                  <CheckCircle2 size={11} className="text-white" />
                </div>
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="relative text-white/40 text-xs">
          By creating an account, you agree to RepairKaro's Terms of Service and Privacy Policy.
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
            <h1 className="text-3xl font-extrabold dark:text-white text-neutral-900 tracking-tight mb-2">Create your account 🚀</h1>
            <p className="dark:text-neutral-400 text-neutral-500 font-light">
              It's free and takes less than a minute.
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-5">
            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-sm">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-semibold dark:text-neutral-300 text-neutral-700 flex items-center gap-2">
                <User size={14} className="text-indigo-400" /> Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className={inputBase}
              />
            </div>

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
              <label className="text-sm font-semibold dark:text-neutral-300 text-neutral-700 flex items-center gap-2">
                <Lock size={14} className="text-indigo-400" /> Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a strong password"
                minLength={8}
                className={inputBase}
              />
              <p className="text-xs dark:text-neutral-600 text-neutral-400 ml-1">Minimum 8 characters</p>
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
                  Create Free Account
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm dark:text-neutral-500 text-neutral-400">
              Already have an account?{" "}
              <Link href="/login" className="font-bold text-indigo-400 hover:text-indigo-300 transition-colors">
                Sign in →
              </Link>
            </p>
          </div>

          <div className="mt-10 pt-6 border-t dark:border-white/5 border-neutral-100 flex items-center justify-center gap-6">
            <div className="flex items-center gap-1.5 text-xs dark:text-neutral-600 text-neutral-400">
              <Shield size={12} className="text-emerald-400" />
              Data Encrypted
            </div>
            <div className="flex items-center gap-1.5 text-xs dark:text-neutral-600 text-neutral-400">
              <CheckCircle2 size={12} className="text-emerald-400" />
              No Spam, Ever
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

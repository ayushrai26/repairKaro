"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  ChevronRight,
  Menu,
  X,
  Wrench,
  LogOut,
  User,
  LayoutDashboard,
  Zap,
  Phone,
  Home,
} from "lucide-react";

export function Navbar() {
  const [user, setUser] = useState<any>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchSession = async () => {
      try {
        const res = await fetch("/api/auth/session");
        const data = await res.json();
        setUser(data.user);
      } catch (err) {}
    };
    fetchSession();

    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/";
  };

  const navLinks = [
    { href: "/", label: "Home", icon: <Home size={16} /> },
    { href: "/repair", label: "Book Repair", icon: <Wrench size={16} /> },
    { href: "/contact", label: "Contact", icon: <Phone size={16} /> },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "dark:bg-[#050508]/80 bg-white/80 backdrop-blur-2xl border-b dark:border-white/5 border-neutral-900/5 py-3 shadow-2xl shadow-black/5"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative w-9 h-9">
              <div className="absolute inset-0 bg-linear-to-br from-indigo-500 to-violet-600 rounded-xl opacity-90 group-hover:opacity-100 transition-opacity" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Zap size={18} className="text-white fill-white" />
              </div>
              <div className="absolute inset-0 rounded-xl ring-1 ring-white/20" />
            </div>
            <span className="text-xl font-bold tracking-tight dark:text-white text-neutral-900">
              Repair<span className="text-indigo-500">Karo</span>
            </span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-xl text-sm font-medium dark:text-neutral-400 text-neutral-500 dark:hover:text-white hover:text-neutral-900 dark:hover:bg-white/5 hover:bg-neutral-100 transition-all"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right section */}
          <div className="flex items-center gap-3">
            <ThemeToggle />

            {user ? (
              <>
                {user.role === "ADMIN" && (
                  <Link
                    href="/admin"
                    className="hidden sm:flex items-center gap-2 text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors px-3 py-2 rounded-xl hover:bg-indigo-500/10"
                  >
                    <LayoutDashboard size={15} />
                    Admin
                  </Link>
                )}
                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl dark:bg-white/5 bg-neutral-100 dark:hover:bg-white/10 hover:bg-neutral-200 transition-all border dark:border-white/5 border-neutral-200"
                  >
                    <div className="w-6 h-6 rounded-lg bg-linear-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold">
                      {user.name?.[0]?.toUpperCase() || "U"}
                    </div>
                    <span className="text-sm font-medium dark:text-neutral-300 text-neutral-700 max-w-[80px] truncate">
                      {user.name?.split(" ")[0] || "User"}
                    </span>
                  </button>
                  {userMenuOpen && (
                    <div className="absolute right-0 top-full mt-2 w-52 dark:bg-neutral-900 bg-white border dark:border-white/10 border-neutral-200 rounded-2xl shadow-2xl shadow-black/20 overflow-hidden z-50">
                      <div className="px-4 py-3 border-b dark:border-white/5 border-neutral-100">
                        <p className="text-sm font-semibold dark:text-white text-neutral-900 truncate">{user.name}</p>
                        <p className="text-xs dark:text-neutral-500 text-neutral-400 truncate">{user.email}</p>
                      </div>
                      <div className="p-1.5">
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-500/10 transition-all"
                        >
                          <LogOut size={15} />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <Link
                href="/login"
                className="hidden sm:flex text-sm font-medium dark:text-neutral-400 text-neutral-500 dark:hover:text-white hover:text-neutral-900 transition-colors px-3 py-2 rounded-xl dark:hover:bg-white/5 hover:bg-neutral-100"
              >
                Sign In
              </Link>
            )}

            <Link
              href="/repair"
              className="relative group bg-linear-to-r from-indigo-600 to-violet-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:shadow-lg hover:shadow-indigo-500/25 active:scale-95 transition-all flex items-center gap-1.5 overflow-hidden shine-effect"
            >
              <span className="relative z-10">Book Now</span>
              <ChevronRight size={15} className="relative z-10 group-hover:translate-x-0.5 transition-transform" />
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl dark:bg-white/5 bg-neutral-100 dark:text-neutral-300 text-neutral-700 dark:hover:bg-white/10 hover:bg-neutral-200 transition-all"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={`absolute right-0 top-0 h-full w-80 dark:bg-neutral-900/95 bg-white/95 backdrop-blur-2xl border-l dark:border-white/5 border-neutral-200 transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between p-5 border-b dark:border-white/5 border-neutral-100">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-linear-to-br from-indigo-500 to-violet-600 rounded-lg flex items-center justify-center">
                <Zap size={15} className="text-white fill-white" />
              </div>
              <span className="font-bold dark:text-white text-neutral-900">RepairKaro</span>
            </div>
            <button
              onClick={() => setMobileOpen(false)}
              className="w-8 h-8 flex items-center justify-center rounded-lg dark:bg-white/5 bg-neutral-100 dark:text-neutral-400 text-neutral-500"
            >
              <X size={16} />
            </button>
          </div>

          {user && (
            <div className="mx-4 mt-4 p-4 dark:bg-white/5 bg-neutral-50 rounded-2xl border dark:border-white/5 border-neutral-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-linear-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold">
                  {user.name?.[0]?.toUpperCase() || "U"}
                </div>
                <div>
                  <p className="font-semibold text-sm dark:text-white text-neutral-900">{user.name}</p>
                  <p className="text-xs dark:text-neutral-500 text-neutral-400">{user.email}</p>
                </div>
              </div>
            </div>
          )}

          <div className="p-4 space-y-1 mt-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 px-4 py-3.5 rounded-xl dark:text-neutral-300 text-neutral-700 dark:hover:bg-white/5 hover:bg-neutral-50 transition-all font-medium"
              >
                <span className="dark:text-neutral-500 text-neutral-400">{link.icon}</span>
                {link.label}
              </Link>
            ))}

            {user?.role === "ADMIN" && (
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 px-4 py-3.5 rounded-xl text-indigo-400 hover:bg-indigo-500/10 transition-all font-medium"
              >
                <LayoutDashboard size={16} />
                Admin Panel
              </Link>
            )}
          </div>

          <div className="absolute bottom-8 left-4 right-4 space-y-3">
            {user ? (
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-red-500 bg-red-500/10 font-semibold text-sm transition-all hover:bg-red-500/20"
              >
                <LogOut size={16} />
                Sign Out
              </button>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full text-center py-3.5 rounded-xl dark:bg-white/5 bg-neutral-100 dark:text-white text-neutral-900 font-semibold text-sm hover:opacity-80 transition-all"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full text-center py-3.5 rounded-xl bg-linear-to-r from-indigo-600 to-violet-600 text-white font-semibold text-sm hover:opacity-90 transition-all"
                >
                  Create Account
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

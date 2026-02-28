"use client";

import Link from 'next/link';
import { ThemeToggle } from '@/components/theme-toggle';

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 border-b border-neutral-200 dark:border-white/5 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold tracking-tighter bg-linear-to-br from-neutral-950 to-neutral-500 dark:from-white dark:to-white/50 bg-clip-text text-transparent">
          RepairKaro
        </Link>
        <div className="flex gap-4 md:gap-8 items-center">
          <Link href="/admin" className="text-sm font-medium text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition-colors hidden sm:block">
            Admin Portal
          </Link>
          <ThemeToggle />
          <Link 
            href="/repair" 
            className="bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 px-6 py-2.5 rounded-full text-sm font-semibold hover:opacity-90 transition-all active:scale-95 shadow-lg shadow-neutral-950/20 dark:shadow-white/10"
          >
            Book Repair
          </Link>
        </div>
      </div>
    </nav>
  );
}

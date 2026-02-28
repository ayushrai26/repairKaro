import Link from 'next/link';
import { Navbar } from '@/components/navbar';

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-950 dark:text-white transition-colors duration-300">
      <Navbar />

      <main className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          {/* Hero Section */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neutral-200 dark:border-white/10 bg-neutral-100 dark:bg-white/5 text-sm font-medium text-neutral-600 dark:text-neutral-300">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Service at your doorstep
            </div>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight bg-linear-to-b from-neutral-950 via-neutral-900 to-neutral-500 dark:from-white dark:via-white dark:to-white/40 bg-clip-text text-transparent leading-[1.1]">
              Mobile repair made <br /> effortless.
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-neutral-500 dark:text-neutral-400 leading-relaxed font-light">
              Choose your device, describe the problem, and we'll come to you. High-quality repairs handled by experts at your home.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Link 
              href="/repair" 
              className="group relative w-full sm:w-auto px-10 py-5 bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 rounded-2xl font-bold text-lg hover:shadow-2xl transition-all overflow-hidden"
            >
              <span className="relative z-10">Start Your Repair</span>
              <div className="absolute inset-0 bg-linear-to-tr from-indigo-500/20 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </Link>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-32 text-left">
            {[
              { title: 'Doorstep Service', desc: 'No need to travel. We come to your home or office.' },
              { title: 'Expert Technicians', desc: 'Certified professionals with years of experience.' },
              { title: 'Genuine Parts', desc: 'Only the best quality components for your device.' }
            ].map((feature, i) => (
              <div key={i} className="group p-8 rounded-3xl border border-neutral-200 dark:border-white/5 bg-neutral-50 dark:bg-white/2 hover:bg-neutral-100 dark:hover:bg-white/5 transition-all hover:-translate-y-1 shadow-sm">
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-neutral-500 dark:text-neutral-500 font-light leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

import Link from "next/link";
import { Navbar } from "@/components/navbar";
import {
  ArrowRight,
  Star,
  Shield,
  Clock,
  Wrench,
  CheckCircle,
  Smartphone,
  Battery,
  Wifi,
  Camera,
  Zap,
  MapPin,
  Users,
  Award,
  TrendingUp,
} from "lucide-react";

const STATS = [
  { value: "50K+", label: "Repairs Done", icon: Wrench },
  { value: "4.9★", label: "Average Rating", icon: Star },
  { value: "120+", label: "Expert Technicians", icon: Users },
  { value: "99%", label: "Satisfaction Rate", icon: Award },
];

const FEATURES = [
  {
    icon: Clock,
    color: "from-sky-500 to-cyan-400",
    bg: "bg-sky-500/10",
    badge: "Under 2 Hours",
    title: "Same-Day Service",
    desc: "Book before noon and get your device repaired the same day. No waiting, no hassle.",
  },
  {
    icon: Shield,
    color: "from-emerald-500 to-green-400",
    bg: "bg-emerald-500/10",
    badge: "6-Month Warranty",
    title: "Quality Guaranteed",
    desc: "Every repair comes backed with a 6-month warranty on both parts and labor.",
  },
  {
    icon: Wrench,
    color: "from-indigo-500 to-violet-500",
    bg: "bg-indigo-500/10",
    badge: "Certified Experts",
    title: "Doorstep Repair",
    desc: "Our certified technicians come to your home or office — you choose the time.",
  },
];

const SERVICES = [
  { icon: Smartphone, label: "Screen Repair", price: "From ₹999", popular: true },
  { icon: Battery, label: "Battery Replacement", price: "From ₹599", popular: false },
  { icon: Wifi, label: "Charging Issue", price: "From ₹449", popular: false },
  { icon: Camera, label: "Camera Repair", price: "From ₹799", popular: false },
  { icon: Zap, label: "Water Damage", price: "From ₹1299", popular: false },
  { icon: Wrench, label: "Full Diagnosis", price: "Free", popular: true },
];

const BRANDS = ["Apple", "Samsung", "Google", "OnePlus", "Xiaomi", "Vivo", "OPPO", "Realme", "Nothing"];

const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    location: "Mumbai",
    rating: 5,
    text: "Got my iPhone screen fixed in 90 minutes at my doorstep. The technician was professional and the quality is perfect. Highly recommend!",
    avatar: "PS",
  },
  {
    name: "Arjun Mehta",
    location: "Bengaluru",
    rating: 5,
    text: "Battery was draining fast, booked a slot and the technician arrived on time. Amazing service at a fraction of the Apple Store cost.",
    avatar: "AM",
  },
  {
    name: "Sneha Patel",
    location: "Delhi",
    rating: 5,
    text: "My OnePlus had water damage. RepairKaro saved it! 6-month warranty gives me so much peace of mind. Will definitely use again.",
    avatar: "SP",
  },
];

const HOW_IT_WORKS = [
  { step: "01", title: "Choose Device & Issue", desc: "Select your phone brand and describe the problem you're facing." },
  { step: "02", title: "Pick Your Time Slot", desc: "Choose a convenient date and time. We work 7 days a week." },
  { step: "03", title: "Expert Arrives at Door", desc: "A certified technician reaches you with all required parts." },
  { step: "04", title: "Pay After Repair", desc: "Verify the work, then pay. We accept all payment methods." },
];

export default function Home() {
  return (
    <div className="min-h-screen dark:bg-[#050508] bg-white dark:text-white text-neutral-900 overflow-x-hidden">
      <Navbar />

      {/* === HERO === */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 px-5">
        {/* Background glows */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-3xl" />
          <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-violet-600/8 rounded-full blur-3xl" />
          <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-cyan-600/6 rounded-full blur-3xl" />
          {/* Grid lines */}
          <div className="absolute inset-0 dark:opacity-[0.03] opacity-[0.06]"
            style={{
              backgroundImage: "linear-gradient(rgba(99,102,241,1) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,1) 1px, transparent 1px)",
              backgroundSize: "80px 80px",
            }}
          />
        </div>

        <div className="relative max-w-6xl mx-auto text-center">
          {/* Live badge */}
          <div className="fade-in-up fade-in-up-delay-1 inline-flex items-center gap-2.5 px-4 py-2 rounded-full dark:bg-white/5 bg-neutral-100 border dark:border-white/10 border-neutral-200 text-sm font-medium dark:text-neutral-300 text-neutral-600 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            Live technicians available in your city
            <ArrowRight size={14} className="text-indigo-400" />
          </div>

          {/* Hero headline */}
          <h1 className="fade-in-up fade-in-up-delay-2 text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[0.95] mb-8">
            <span className="dark:text-white text-neutral-900">Your broken phone,</span>
            <br />
            <span className="gradient-text">fixed at your door.</span>
          </h1>

          <p className="fade-in-up fade-in-up-delay-3 max-w-2xl mx-auto text-lg md:text-xl dark:text-neutral-400 text-neutral-500 leading-relaxed mb-12 font-light">
            Expert technicians come to you. Premium parts, 6-month warranty, and same-day service guaranteed. No travel. No waiting.
          </p>

          {/* CTA Buttons */}
          <div className="fade-in-up fade-in-up-delay-4 flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Link
              href="/repair"
              className="group relative inline-flex items-center gap-2.5 px-8 py-4 bg-linear-to-r from-indigo-600 to-violet-600 text-white rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-indigo-500/30 hover:-translate-y-0.5 active:scale-95 transition-all overflow-hidden shine-effect"
            >
              <span className="relative z-10">Book a Repair Now</span>
              <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 dark:bg-white/5 bg-neutral-100 dark:text-white text-neutral-900 rounded-2xl font-bold text-lg hover:dark:bg-white/10 hover:bg-neutral-200 transition-all border dark:border-white/10 border-neutral-200"
            >
              Talk to Us
            </Link>
          </div>

          {/* Social proof micro stats */}
          <div className="fade-in-up fade-in-up-delay-5 flex flex-wrap justify-center gap-6 dark:text-neutral-500 text-neutral-400 text-sm">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-1.5">
                {["AM","PS","AR","SK"].map((a, i) => (
                  <div key={i} className="w-7 h-7 rounded-full bg-linear-to-br from-indigo-500 to-violet-600 border-2 dark:border-[#050508] border-white flex items-center justify-center text-[9px] font-bold text-white">
                    {a}
                  </div>
                ))}
              </div>
              <span>50,000+ happy customers</span>
            </div>
            <div className="flex items-center gap-1.5">
              {[1,2,3,4,5].map(i => (
                <Star key={i} size={14} className="text-amber-400 fill-amber-400" />
              ))}
              <span>4.9/5 from 12,000+ reviews</span>
            </div>
          </div>
        </div>
      </section>

      {/* === TICKER BRAND BAR === */}
      <section className="py-8 border-y dark:border-white/5 border-neutral-100 overflow-hidden">
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-24 dark:bg-linear-to-r dark:from-[#050508] from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 dark:bg-linear-to-l dark:from-[#050508] from-white to-transparent z-10 pointer-events-none" />
          <div className="ticker-track">
            {[...BRANDS, ...BRANDS].map((brand, i) => (
              <div key={i} className="flex items-center gap-2 mx-12 dark:text-neutral-500 text-neutral-400 text-sm font-semibold tracking-wide whitespace-nowrap">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500/40" />
                {brand}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === STATS BAR === */}
      <section className="py-20 px-5">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} className="relative p-6 rounded-3xl dark:bg-white/3 bg-neutral-50 border dark:border-white/5 border-neutral-100 text-center group card-hover">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-2xl bg-linear-to-br from-indigo-500/20 to-violet-500/20 flex items-center justify-center">
                    <Icon size={22} className="text-indigo-400" />
                  </div>
                  <div className="text-3xl md:text-4xl font-extrabold dark:text-white text-neutral-900 mb-1 tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-sm dark:text-neutral-500 text-neutral-400 font-medium">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* === FEATURES === */}
      <section className="py-20 px-5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-indigo-400 dark:bg-indigo-500/10 bg-indigo-50 border dark:border-indigo-500/20 border-indigo-100 mb-4">
              Why RepairKaro
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold dark:text-white text-neutral-900 tracking-tight">
              Repair experience,{" "}
              <span className="gradient-text">reimagined.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              return (
                <div
                  key={i}
                  className="relative p-8 rounded-3xl dark:bg-white/3 bg-neutral-50 border dark:border-white/5 border-neutral-100 group card-hover overflow-hidden"
                >
                  <div className={`absolute top-0 right-0 w-40 h-40 rounded-full blur-3xl opacity-20 bg-linear-to-br ${f.color} pointer-events-none`} />
                  <div className={`w-14 h-14 rounded-2xl ${f.bg} flex items-center justify-center mb-6`}>
                    <Icon size={26} className={`bg-linear-to-br ${f.color} bg-clip-text`} style={{ color: "transparent", stroke: "url(#grad)" }} />
                    <Icon size={26} className="absolute opacity-0" />
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold dark:bg-white/5 bg-neutral-100 dark:text-neutral-400 text-neutral-500 mb-4">
                    <CheckCircle size={11} className="text-emerald-400" />
                    {f.badge}
                  </div>
                  <h3 className="text-xl font-bold dark:text-white text-neutral-900 mb-3">{f.title}</h3>
                  <p className="dark:text-neutral-400 text-neutral-500 leading-relaxed font-light">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* === SERVICES === */}
      <section className="py-20 px-5 dark:bg-white/1.5 bg-neutral-50/80">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-violet-400 dark:bg-violet-500/10 bg-violet-50 border dark:border-violet-500/20 border-violet-100 mb-4">
              Our Services
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold dark:text-white text-neutral-900 tracking-tight">
              What we <span className="gradient-text">fix.</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {SERVICES.map((service, i) => {
              const Icon = service.icon;
              return (
                <Link
                  key={i}
                  href="/repair"
                  className="relative group p-6 rounded-3xl dark:bg-white/3 bg-white border dark:border-white/5 border-neutral-100 hover:dark:border-indigo-500/30 hover:border-indigo-200 card-hover flex flex-col gap-4"
                >
                  {service.popular && (
                    <span className="absolute top-4 right-4 px-2.5 py-1 rounded-full text-[10px] font-bold bg-linear-to-r from-indigo-600 to-violet-600 text-white uppercase tracking-wide">
                      Popular
                    </span>
                  )}
                  <div className="w-11 h-11 rounded-2xl dark:bg-white/5 bg-neutral-100 group-hover:bg-indigo-500/10 transition-colors flex items-center justify-center dark:text-neutral-400 text-neutral-500 group-hover:text-indigo-400">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold dark:text-white text-neutral-900 mb-1">{service.label}</h3>
                    <p className="text-sm text-indigo-400 font-semibold">{service.price}</p>
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/repair"
              className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-semibold transition-colors"
            >
              View all services <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* === HOW IT WORKS === */}
      <section className="py-24 px-5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-cyan-400 dark:bg-cyan-500/10 bg-cyan-50 border dark:border-cyan-500/20 border-cyan-100 mb-4">
              How It Works
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold dark:text-white text-neutral-900 tracking-tight">
              Fixed in{" "}
              <span className="gradient-text">4 simple steps.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((step, i) => (
              <div key={i} className="relative p-7 rounded-3xl dark:bg-white/3 bg-neutral-50 border dark:border-white/5 border-neutral-100">
                {i < HOW_IT_WORKS.length - 1 && (
                  <div className="absolute hidden lg:block top-1/2 -right-3 w-6 h-px dark:bg-indigo-500/20 bg-indigo-200 z-10" />
                )}
                <div className="text-5xl font-black gradient-text mb-4 leading-none">{step.step}</div>
                <h3 className="font-bold dark:text-white text-neutral-900 mb-2 text-lg">{step.title}</h3>
                <p className="text-sm dark:text-neutral-500 text-neutral-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === TESTIMONIALS === */}
      <section className="py-20 px-5 dark:bg-white/1.5 bg-neutral-50/80">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-amber-400 dark:bg-amber-500/10 bg-amber-50 border dark:border-amber-500/20 border-amber-100 mb-4">
              Customer Reviews
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold dark:text-white text-neutral-900 tracking-tight">
              Loved by{" "}
              <span className="gradient-text">50,000+ customers.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="p-8 rounded-3xl dark:bg-white/3 bg-white border dark:border-white/5 border-neutral-100 card-hover">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} size={14} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="dark:text-neutral-300 text-neutral-600 leading-relaxed mb-6 font-light">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-linear-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-sm font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-sm dark:text-white text-neutral-900">{t.name}</p>
                    <p className="text-xs dark:text-neutral-500 text-neutral-400 flex items-center gap-1">
                      <MapPin size={10} />
                      {t.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === CTA BANNER === */}
      <section className="py-24 px-5">
        <div className="max-w-5xl mx-auto">
          <div className="relative overflow-hidden rounded-4xl p-12 md:p-20 text-center bg-linear-to-br from-indigo-600 via-violet-600 to-purple-700">
            {/* Background noise */}
            <div className="absolute inset-0 opacity-30"
              style={{
                backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.1'/%3E%3C/svg%3E\")",
              }}
            />
            <div className="absolute inset-0 rounded-4xl ring-1 ring-white/10" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-white/10 blur-3xl rounded-full" />

            <div className="relative">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-white/20 text-white/80 text-xs font-bold uppercase tracking-widest mb-6">
                <TrendingUp size={12} />
                Limited slots this week
              </div>
              <h2 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6">
                Your phone deserves<br />the best repair.
              </h2>
              <p className="text-white/70 text-lg mb-10 font-light max-w-xl mx-auto">
                Join 50,000+ customers who trust RepairKaro for fast, reliable, and guaranteed mobile repairs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/repair"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-indigo-600 rounded-2xl font-extrabold text-lg hover:shadow-2xl hover:-translate-y-0.5 transition-all group"
                >
                  Book a Repair
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 border border-white/20 text-white rounded-2xl font-bold text-lg hover:bg-white/20 transition-all"
                >
                  Get a Free Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === FOOTER === */}
      <footer className="border-t dark:border-white/5 border-neutral-100 px-5 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 bg-linear-to-br from-indigo-500 to-violet-600 rounded-xl flex items-center justify-center">
                  <Zap size={17} className="text-white fill-white" />
                </div>
                <span className="text-xl font-bold dark:text-white text-neutral-900">
                  Repair<span className="text-indigo-500">Karo</span>
                </span>
              </div>
              <p className="dark:text-neutral-500 text-neutral-400 text-sm leading-relaxed max-w-xs font-light">
                India's most trusted doorstep mobile repair service. Expert technicians, genuine parts, guaranteed results.
              </p>
            </div>
            <div>
              <h4 className="font-bold dark:text-white text-neutral-900 mb-4 text-sm uppercase tracking-wider">Services</h4>
              <ul className="space-y-2.5 text-sm dark:text-neutral-500 text-neutral-400">
                {["Screen Repair", "Battery Replacement", "Charging Issue", "Camera Repair", "Water Damage"].map((s) => (
                  <li key={s}>
                    <Link href="/repair" className="hover:text-indigo-400 transition-colors">{s}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold dark:text-white text-neutral-900 mb-4 text-sm uppercase tracking-wider">Company</h4>
              <ul className="space-y-2.5 text-sm dark:text-neutral-500 text-neutral-400">
                {[
                  { label: "Contact", href: "/contact" },
                  { label: "Sign In", href: "/login" },
                  { label: "Create Account", href: "/register" },
                  { label: "Admin Panel", href: "/admin" },
                ].map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="hover:text-indigo-400 transition-colors">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="border-t dark:border-white/5 border-neutral-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs dark:text-neutral-600 text-neutral-400">
              © {new Date().getFullYear()} RepairKaro. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-xs dark:text-neutral-600 text-neutral-400">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              All systems operational
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

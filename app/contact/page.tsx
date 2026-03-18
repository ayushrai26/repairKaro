"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import {
  Mail,
  User,
  MessageSquare,
  Send,
  Loader2,
  CheckCircle2,
  Phone,
  MapPin,
  Clock,
  Headphones,
  Star,
  ArrowRight,
  Zap,
} from "lucide-react";

const CONTACT_INFO = [
  {
    icon: Mail,
    label: "Email us",
    value: "support@repairkaro.com",
    sub: "We reply within 2 hours",
    color: "text-blue-400",
    bg: "dark:bg-blue-500/10 bg-blue-50",
    border: "dark:border-blue-500/20 border-blue-100",
  },
  {
    icon: Phone,
    label: "Call us",
    value: "+91 98765 43210",
    sub: "Mon – Sat, 9am – 8pm",
    color: "text-emerald-400",
    bg: "dark:bg-emerald-500/10 bg-emerald-50",
    border: "dark:border-emerald-500/20 border-emerald-100",
  },
  {
    icon: MapPin,
    label: "Headquarters",
    value: "Mumbai, Maharashtra",
    sub: "Serving 30+ cities",
    color: "text-violet-400",
    bg: "dark:bg-violet-500/10 bg-violet-50",
    border: "dark:border-violet-500/20 border-violet-100",
  },
  {
    icon: Clock,
    label: "Response Time",
    value: "Under 4 Hours",
    sub: "Average response time",
    color: "text-amber-400",
    bg: "dark:bg-amber-500/10 bg-amber-50",
    border: "dark:border-amber-500/20 border-amber-100",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSubmitted(true);
        setFormData({ name: "", email: "", subject: "", message: "" });
      }
    } catch {
      alert("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputBase =
    "w-full px-5 py-4 dark:bg-white/5 bg-white dark:border-white/10 border-neutral-200 border rounded-2xl dark:text-white text-neutral-900 dark:placeholder:text-neutral-600 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all text-sm font-medium";

  return (
    <div className="min-h-screen dark:bg-[#050508] bg-white dark:text-white text-neutral-900 overflow-x-hidden">
      <Navbar />

      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-indigo-600/8 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-0 w-[300px] h-[300px] bg-violet-600/6 rounded-full blur-3xl" />
      </div>

      <main className="relative pt-28 pb-24 px-5">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-indigo-400 dark:bg-indigo-500/10 bg-indigo-50 border dark:border-indigo-500/20 border-indigo-100 mb-5">
              <Headphones size={12} />
              24/7 Support
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-5">
              Let's <span className="gradient-text">get in touch.</span>
            </h1>
            <p className="max-w-xl mx-auto dark:text-neutral-400 text-neutral-500 text-lg font-light leading-relaxed">
              Have a question about our repair service? Need a custom quote? Our team is here to help.
            </p>
          </div>

          {/* Contact Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {CONTACT_INFO.map((info, i) => {
              const Icon = info.icon;
              return (
                <div
                  key={i}
                  className={`p-5 rounded-3xl ${info.bg} border ${info.border} card-hover`}
                >
                  <div className={`w-10 h-10 rounded-2xl dark:bg-white/5 bg-white flex items-center justify-center ${info.color} mb-4`}>
                    <Icon size={18} />
                  </div>
                  <p className="text-[11px] font-bold uppercase tracking-widest dark:text-neutral-500 text-neutral-400 mb-1">{info.label}</p>
                  <p className={`font-bold text-sm ${info.color} mb-0.5`}>{info.value}</p>
                  <p className="text-xs dark:text-neutral-600 text-neutral-400">{info.sub}</p>
                </div>
              );
            })}
          </div>

          {/* Main content – form + testimonial */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              <div className="p-8 rounded-3xl dark:bg-white/3 bg-neutral-50 border dark:border-white/5 border-neutral-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-linear-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
                    <Zap size={22} className="text-white fill-white" />
                  </div>
                  <div>
                    <h2 className="font-bold dark:text-white text-neutral-900">Quick Support</h2>
                    <p className="text-xs dark:text-neutral-500 text-neutral-400">Typical reply in &lt; 2 hrs</p>
                  </div>
                </div>
                <div className="space-y-4 text-sm">
                  {[
                    "Repair status tracking",
                    "Custom business quotes",
                    "Bulk device repair plans",
                    "Warranty claim support",
                    "Part sourcing enquiries",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 dark:text-neutral-400 text-neutral-500">
                      <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                        <CheckCircle2 size={11} className="text-emerald-400" />
                      </div>
                      {item}
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-6 border-t dark:border-white/5 border-neutral-200">
                  <p className="text-xs dark:text-neutral-500 text-neutral-400 mb-4">Customers love our support</p>
                  <div className="flex items-center gap-2">
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map(i => (
                        <Star key={i} size={14} className="text-amber-400 fill-amber-400" />
                      ))}
                    </div>
                    <span className="text-sm font-bold dark:text-white text-neutral-900">4.9/5</span>
                    <span className="text-xs dark:text-neutral-500 text-neutral-400">from 12k+ reviews</span>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-linear-to-br from-indigo-600 to-violet-700 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                <h3 className="font-extrabold text-lg mb-2 relative z-10">Need urgent repair?</h3>
                <p className="text-sm text-white/70 mb-4 font-light relative z-10">Book directly and get a technician within 2 hours.</p>
                <a
                  href="/repair"
                  className="relative z-10 inline-flex items-center gap-2 px-5 py-3 bg-white text-indigo-600 rounded-2xl text-sm font-extrabold hover:-translate-y-0.5 transition-all shadow-xl"
                >
                  Book Now <ArrowRight size={15} />
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="dark:bg-white/3 bg-neutral-50 border dark:border-white/8 border-neutral-200 rounded-3xl p-8 shadow-xl shadow-black/5">
                {submitted ? (
                  <div className="py-16 flex flex-col items-center text-center space-y-5">
                    <div className="w-20 h-20 rounded-full bg-emerald-500/10 border-2 border-emerald-500/30 flex items-center justify-center text-emerald-400 animate-bounce">
                      <CheckCircle2 size={40} />
                    </div>
                    <div>
                      <h2 className="text-2xl font-extrabold dark:text-white text-neutral-900 mb-2">Message Sent! 🎉</h2>
                      <p className="dark:text-neutral-400 text-neutral-500 font-light">
                        Thanks for reaching out. Our team will get back to you within 4 hours.
                      </p>
                    </div>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-3 bg-linear-to-r from-indigo-600 to-violet-600 text-white rounded-2xl font-bold hover:shadow-lg hover:shadow-indigo-500/30 transition-all"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <h2 className="text-2xl font-extrabold dark:text-white text-neutral-900 mb-6">Send us a message</h2>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold dark:text-neutral-300 text-neutral-700 flex items-center gap-2">
                          <User size={14} className="text-indigo-400" /> Full Name
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="John Doe"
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
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="name@example.com"
                          className={inputBase}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold dark:text-neutral-300 text-neutral-700 flex items-center gap-2">
                        <MessageSquare size={14} className="text-indigo-400" /> Subject
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="How can we help you?"
                        className={inputBase}
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold dark:text-neutral-300 text-neutral-700">
                        Message
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us more about your inquiry, device issue, or feedback..."
                        className={`${inputBase} resize-none`}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 bg-linear-to-r from-indigo-600 to-violet-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-indigo-500/30 hover:-translate-y-0.5 active:scale-95 transition-all disabled:opacity-70 disabled:pointer-events-none"
                    >
                      {loading ? (
                        <Loader2 size={20} className="animate-spin" />
                      ) : (
                        <>
                          Send Message
                          <Send size={17} />
                        </>
                      )}
                    </button>

                    <p className="text-center text-xs dark:text-neutral-600 text-neutral-400">
                      🔒 We respect your privacy. Your details are never shared with third parties.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

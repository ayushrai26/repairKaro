"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/navbar";
import {
  CheckCircle2,
  ChevronRight,
  Loader2,
  Smartphone,
  Wrench,
  MapPin,
  Star,
  Shield,
  Clock,
  ArrowLeft,
  Zap,
} from "lucide-react";

const BRANDS = [
  { name: "Apple", emoji: "🍎" },
  { name: "Samsung", emoji: "📱" },
  { name: "Google", emoji: "🔵" },
  { name: "OnePlus", emoji: "🔴" },
  { name: "Xiaomi", emoji: "🟠" },
  { name: "Vivo", emoji: "🟣" },
  { name: "OPPO", emoji: "🟢" },
  { name: "Realme", emoji: "⚡" },
  { name: "Nothing", emoji: "⬛" },
  { name: "Other", emoji: "📲" },
];

const PROBLEMS = [
  { label: "Screen Damage", icon: "💥", price: "From ₹999" },
  { label: "Battery Replacement", icon: "🔋", price: "From ₹599" },
  { label: "Charging Issue", icon: "⚡", price: "From ₹449" },
  { label: "Water Damage", icon: "💧", price: "From ₹1,299" },
  { label: "Camera Repair", icon: "📷", price: "From ₹799" },
  { label: "Software Issue", icon: "💾", price: "From ₹349" },
  { label: "Speaker / Mic", icon: "🔉", price: "From ₹499" },
  { label: "Other", icon: "🔧", price: "Custom quote" },
];

const STEPS = [
  { id: 1, label: "Device", icon: Smartphone },
  { id: 2, label: "Problem", icon: Wrench },
  { id: 3, label: "Details", icon: MapPin },
];

export default function RepairPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    brand: "",
    model: "",
    problem: "",
    userName: "",
    userPhone: "",
    userAddress: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const handleNext = () => setStep((s) => s + 1);
  const handleBack = () => setStep((s) => s - 1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/repair", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setSuccess(true);
        setTimeout(() => router.push("/"), 3000);
      }
    } catch {
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen dark:bg-[#050508] bg-white dark:text-white text-neutral-900 flex items-center justify-center p-5">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 rounded-full bg-emerald-500/10 border-2 border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto mb-6 animate-bounce">
            <CheckCircle2 size={48} />
          </div>
          <h1 className="text-3xl font-extrabold dark:text-white text-neutral-900 mb-3">Booking Confirmed!</h1>
          <p className="dark:text-neutral-400 text-neutral-500 mb-2 leading-relaxed">
            Your repair request for <span className="text-indigo-400 font-semibold">{formData.brand} {formData.model}</span> has been submitted.
          </p>
          <p className="text-sm dark:text-neutral-500 text-neutral-400">
            Our technician will call you within 30 minutes to confirm the appointment. Redirecting you home...
          </p>
          <div className="mt-6 flex justify-center">
            <div className="h-1 w-48 dark:bg-white/5 bg-neutral-200 rounded-full overflow-hidden">
              <div className="h-full bg-linear-to-r from-indigo-500 to-violet-500 rounded-full animate-[width_3s_linear_forwards]" style={{ width: "100%", animation: "progress 3s linear forwards" }} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen dark:bg-[#050508] bg-white dark:text-white text-neutral-900">
      <Navbar />

      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-indigo-600/8 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-2xl mx-auto px-5 pt-28 pb-20">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-indigo-400 dark:bg-indigo-500/10 bg-indigo-50 border dark:border-indigo-500/20 border-indigo-100 mb-5">
            <Zap size={12} className="fill-indigo-400 text-indigo-400" />
            Same-Day Service Available
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-3">
            Book Your <span className="gradient-text">Repair</span>
          </h1>
          <p className="dark:text-neutral-400 text-neutral-500 font-light">
            Fill out 3 quick steps and we'll have a technician at your door.
          </p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center justify-center mb-10 gap-0">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            const isActive = step === s.id;
            const isDone = step > s.id;
            return (
              <div key={s.id} className="flex items-center">
                <div className="flex flex-col items-center gap-2">
                  <div
                    className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all duration-300 font-bold text-sm ${
                      isDone
                        ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30"
                        : isActive
                        ? "bg-linear-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/30"
                        : "dark:bg-white/5 bg-neutral-100 dark:text-neutral-500 text-neutral-400"
                    }`}
                  >
                    {isDone ? <CheckCircle2 size={18} /> : <Icon size={18} />}
                  </div>
                  <span className={`text-xs font-semibold ${isActive ? "text-indigo-400" : isDone ? "text-emerald-400" : "dark:text-neutral-600 text-neutral-300"}`}>
                    {s.label}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`w-16 md:w-24 h-px mx-2 mb-5 transition-all duration-500 ${step > s.id ? "bg-linear-to-r from-emerald-500 to-indigo-500" : "dark:bg-white/10 bg-neutral-200"}`} />
                )}
              </div>
            );
          })}
        </div>

        {/* Form card */}
        <div className="relative dark:bg-white/3 bg-neutral-50/80 border dark:border-white/8 border-neutral-200 rounded-3xl p-6 sm:p-10 shadow-2xl shadow-black/10">
          <form onSubmit={handleSubmit}>
            {/* Step 1: Select device */}
            {step === 1 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-400">
                <div>
                  <h2 className="text-2xl font-bold mb-1">What's your device?</h2>
                  <p className="text-sm dark:text-neutral-500 text-neutral-400">Select your phone brand</p>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                  {BRANDS.map((brand) => (
                    <button
                      key={brand.name}
                      type="button"
                      onClick={() => setFormData({ ...formData, brand: brand.name })}
                      className={`p-3 rounded-2xl border text-sm font-semibold transition-all flex flex-col items-center gap-1.5 ${
                        formData.brand === brand.name
                          ? "dark:bg-indigo-500/20 bg-indigo-50 border-indigo-500 text-indigo-400 shadow-lg shadow-indigo-500/10"
                          : "dark:bg-white/3 bg-white dark:border-white/8 border-neutral-200 dark:text-neutral-400 text-neutral-500 dark:hover:border-white/20 hover:border-neutral-300"
                      }`}
                    >
                      <span className="text-2xl">{brand.emoji}</span>
                      <span className="text-xs">{brand.name}</span>
                    </button>
                  ))}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold dark:text-neutral-300 text-neutral-700">
                    Model Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. iPhone 15 Pro, Galaxy S24 Ultra"
                    className="w-full px-5 py-4 dark:bg-white/5 bg-white dark:border-white/10 border-neutral-200 border rounded-2xl dark:text-white text-neutral-900 dark:placeholder:text-neutral-600 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all text-sm font-medium"
                    value={formData.model}
                    onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                  />
                </div>
                <button
                  disabled={!formData.brand || !formData.model}
                  type="button"
                  onClick={handleNext}
                  className="w-full py-4 bg-linear-to-r from-indigo-600 to-violet-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-indigo-500/30 active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-none"
                >
                  Continue <ChevronRight size={18} />
                </button>
              </div>
            )}

            {/* Step 2: Select problem */}
            {step === 2 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-400">
                <div>
                  <h2 className="text-2xl font-bold mb-1">What's the issue?</h2>
                  <p className="text-sm dark:text-neutral-500 text-neutral-400">Select the problem with your {formData.brand} {formData.model}</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PROBLEMS.map((prob) => (
                    <button
                      key={prob.label}
                      type="button"
                      onClick={() => setFormData({ ...formData, problem: prob.label })}
                      className={`p-4 rounded-2xl border text-left transition-all ${
                        formData.problem === prob.label
                          ? "dark:bg-indigo-500/20 bg-indigo-50 border-indigo-500 shadow-lg shadow-indigo-500/10"
                          : "dark:bg-white/3 bg-white dark:border-white/8 border-neutral-200 dark:hover:border-white/20 hover:border-neutral-300"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{prob.icon}</span>
                          <span className={`text-sm font-bold ${formData.problem === prob.label ? "text-indigo-400" : "dark:text-neutral-300 text-neutral-700"}`}>
                            {prob.label}
                          </span>
                        </div>
                        <span className={`text-xs font-medium ${formData.problem === prob.label ? "text-indigo-300" : "dark:text-neutral-600 text-neutral-400"}`}>
                          {prob.price}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="flex items-center gap-2 px-6 py-4 dark:bg-white/5 bg-neutral-100 rounded-2xl font-bold dark:text-neutral-400 text-neutral-500 dark:hover:bg-white/10 hover:bg-neutral-200 transition-all"
                  >
                    <ArrowLeft size={18} />
                  </button>
                  <button
                    disabled={!formData.problem}
                    type="button"
                    onClick={handleNext}
                    className="flex-1 py-4 bg-linear-to-r from-indigo-600 to-violet-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-indigo-500/30 active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Next Step <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Personal details */}
            {step === 3 && (
              <div className="space-y-7 animate-in fade-in slide-in-from-right-4 duration-400">
                <div>
                  <h2 className="text-2xl font-bold mb-1">Where can we reach you?</h2>
                  <p className="text-sm dark:text-neutral-500 text-neutral-400">We need your details to confirm the appointment</p>
                </div>

                {/* Summary chip */}
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1.5 rounded-xl dark:bg-indigo-500/10 bg-indigo-50 border dark:border-indigo-500/20 border-indigo-200 text-indigo-400 text-xs font-bold">
                    📱 {formData.brand} {formData.model}
                  </span>
                  <span className="px-3 py-1.5 rounded-xl dark:bg-violet-500/10 bg-violet-50 border dark:border-violet-500/20 border-violet-200 text-violet-400 text-xs font-bold">
                    🔧 {formData.problem}
                  </span>
                </div>

                <div className="space-y-4">
                  {[
                    { label: "Full Name", key: "userName", placeholder: "Your full name", type: "text" },
                    { label: "Phone Number", key: "userPhone", placeholder: "+91 98765 43210", type: "tel" },
                  ].map((field) => (
                    <div key={field.key} className="space-y-2">
                      <label className="text-sm font-semibold dark:text-neutral-300 text-neutral-700">
                        {field.label} <span className="text-red-400">*</span>
                      </label>
                      <input
                        required
                        type={field.type}
                        placeholder={field.placeholder}
                        className="w-full px-5 py-4 dark:bg-white/5 bg-white dark:border-white/10 border-neutral-200 border rounded-2xl dark:text-white text-neutral-900 dark:placeholder:text-neutral-600 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all text-sm font-medium"
                        value={(formData as any)[field.key]}
                        onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                      />
                    </div>
                  ))}
                  <div className="space-y-2">
                    <label className="text-sm font-semibold dark:text-neutral-300 text-neutral-700">
                      Repair Address <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      required
                      placeholder="Enter your complete home or office address"
                      rows={3}
                      className="w-full px-5 py-4 dark:bg-white/5 bg-white dark:border-white/10 border-neutral-200 border rounded-2xl dark:text-white text-neutral-900 dark:placeholder:text-neutral-600 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all text-sm font-medium resize-none"
                      value={formData.userAddress}
                      onChange={(e) => setFormData({ ...formData, userAddress: e.target.value })}
                    />
                  </div>
                </div>

                {/* Trust badges */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { icon: Shield, text: "6 Month Warranty" },
                    { icon: Clock, text: "Same-Day Service" },
                    { icon: Star, text: "4.9/5 Rating" },
                  ].map((badge, i) => {
                    const Icon = badge.icon;
                    return (
                      <div key={i} className="flex flex-col items-center gap-1.5 p-3 rounded-2xl dark:bg-white/3 bg-neutral-100 border dark:border-white/5 border-neutral-200">
                        <Icon size={16} className="text-indigo-400" />
                        <span className="text-xs font-medium dark:text-neutral-500 text-neutral-400 text-center leading-tight">{badge.text}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="flex items-center gap-2 px-6 py-4 dark:bg-white/5 bg-neutral-100 rounded-2xl font-bold dark:text-neutral-400 text-neutral-500 dark:hover:bg-white/10 hover:bg-neutral-200 transition-all"
                  >
                    <ArrowLeft size={18} />
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 py-4 bg-linear-to-r from-indigo-600 to-violet-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-indigo-500/30 active:scale-95 transition-all disabled:opacity-70"
                  >
                    {loading ? (
                      <Loader2 size={20} className="animate-spin" />
                    ) : (
                      <>
                        Confirm Repair Request
                        <CheckCircle2 size={18} />
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Bottom reassurance */}
        <p className="text-center text-xs dark:text-neutral-600 text-neutral-400 mt-6">
          🔒 Your information is secure and never shared. By booking you agree to our terms of service.
        </p>
      </div>
    </div>
  );
}

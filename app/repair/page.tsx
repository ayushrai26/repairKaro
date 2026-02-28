"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/navbar';

const BRANDS = ['Apple', 'Samsung', 'Google', 'OnePlus', 'Xiaomi', 'Other'];
const PROBLEMS = [
  'Screen Damage',
  'Battery Replacement',
  'Charging Issue',
  'Water Damage',
  'Camera Repair',
  'Software Issue',
  'Buttons/Touch Unresponsive',
  'Other'
];

export default function RepairPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    problem: '',
    userName: '',
    userPhone: '',
    userAddress: '',
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleNext = () => setStep(s => s + 1);
  const handleBack = () => setStep(s => s - 1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/repair', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        alert('Repair request submitted successfully! Our technician will contact you soon.');
        router.push('/');
      }
    } catch (err) {
      alert('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-950 dark:text-white transition-colors duration-300">
      <Navbar />
      
      <div className="max-w-2xl mx-auto px-6 pt-32 pb-20">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold mb-4 tracking-tight">Book a Repair</h1>
          <div className="flex justify-center gap-4 text-sm text-neutral-400 dark:text-neutral-500 font-medium">
            <span className={step >= 1 ? 'text-neutral-950 dark:text-white' : ''}>1. Device</span>
            <span>/</span>
            <span className={step >= 2 ? 'text-neutral-950 dark:text-white' : ''}>2. Problem</span>
            <span>/</span>
            <span className={step >= 3 ? 'text-neutral-950 dark:text-white' : ''}>3. Details</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8 bg-neutral-50 dark:bg-white/2 border border-neutral-200 dark:border-white/10 p-6 sm:p-10 rounded-3xl shadow-xl shadow-neutral-950/5 dark:shadow-none">
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-xl font-semibold">Select your device</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {BRANDS.map(brand => (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => setFormData({ ...formData, brand })}
                    className={`p-4 rounded-xl border text-sm font-medium transition-all ${
                      formData.brand === brand 
                        ? 'bg-neutral-950 dark:bg-white text-white dark:text-neutral-900 border-neutral-950 dark:border-white shadow-lg' 
                        : 'bg-white dark:bg-white/5 border-neutral-200 dark:border-white/10 text-neutral-500 dark:text-neutral-400 hover:border-neutral-400 dark:hover:border-white/30'
                    }`}
                  >
                    {brand}
                  </button>
                ))}
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-neutral-400 dark:text-neutral-500 px-1">Model Name</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. iPhone 15 Pro, Galaxy S24"
                  className="w-full bg-white dark:bg-white/5 border border-neutral-200 dark:border-white/10 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-white/20 transition-all placeholder:text-neutral-300 dark:placeholder:text-neutral-700 text-neutral-900 dark:text-white"
                  value={formData.model}
                  onChange={e => setFormData({ ...formData, model: e.target.value })}
                />
              </div>
              <button
                disabled={!formData.brand || !formData.model}
                type="button"
                onClick={handleNext}
                className="w-full py-4 bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 rounded-xl font-bold hover:opacity-90 transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-lg shadow-neutral-950/20 dark:shadow-none"
              >
                Continue
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-xl font-semibold">What's the issue?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PROBLEMS.map(prob => (
                  <button
                    key={prob}
                    type="button"
                    onClick={() => setFormData({ ...formData, problem: prob })}
                    className={`p-4 rounded-xl border text-sm font-medium transition-all text-left ${
                      formData.problem === prob 
                        ? 'bg-neutral-950 dark:bg-white text-white dark:text-neutral-900 border-neutral-950 dark:border-white shadow-lg' 
                        : 'bg-white dark:bg-white/5 border-neutral-200 dark:border-white/10 text-neutral-500 dark:text-neutral-400 hover:border-neutral-400 dark:hover:border-white/30'
                    }`}
                  >
                    {prob}
                  </button>
                ))}
              </div>
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={handleBack}
                  className="flex-1 py-4 border border-neutral-200 dark:border-white/10 rounded-xl font-bold hover:bg-neutral-100 dark:hover:bg-white/5 transition-all text-neutral-500 dark:text-neutral-400"
                >
                  Back
                </button>
                <button
                  disabled={!formData.problem}
                  type="button"
                  onClick={handleNext}
                  className="flex-2 py-4 bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 rounded-xl font-bold hover:opacity-90 transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-lg shadow-neutral-950/20 dark:shadow-none"
                >
                  Next Step
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-xl font-semibold">Where can we reach you?</h2>
              <div className="space-y-4">
                {[
                  { label: 'Full Name', key: 'userName', placeholder: 'John Doe', type: 'text' },
                  { label: 'Phone Number', key: 'userPhone', placeholder: '+1 234 567 890', type: 'tel' },
                ].map(field => (
                  <div key={field.key} className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-neutral-400 dark:text-neutral-500 px-1">{field.label}</label>
                    <input
                      required
                      type={field.type}
                      placeholder={field.placeholder}
                      className="w-full bg-white dark:bg-white/5 border border-neutral-200 dark:border-white/10 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-white/20 transition-all placeholder:text-neutral-300 dark:placeholder:text-neutral-700 text-neutral-900 dark:text-white"
                      value={(formData as any)[field.key]}
                      onChange={e => setFormData({ ...formData, [field.key]: e.target.value })}
                    />
                  </div>
                ))}
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-neutral-400 dark:text-neutral-500 px-1">Repair Address</label>
                  <textarea
                    required
                    placeholder="Enter your full home address"
                    rows={3}
                    className="w-full bg-white dark:bg-white/5 border border-neutral-200 dark:border-white/10 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-white/20 transition-all placeholder:text-neutral-300 dark:placeholder:text-neutral-700 text-neutral-900 dark:text-white resize-none"
                    value={formData.userAddress}
                    onChange={e => setFormData({ ...formData, userAddress: e.target.value })}
                  />
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={handleBack}
                  className="flex-1 py-4 border border-neutral-200 dark:border-white/10 rounded-xl font-bold hover:bg-neutral-100 dark:hover:bg-white/5 transition-all text-neutral-500 dark:text-neutral-400"
                >
                  Back
                </button>
                <button
                  disabled={loading}
                  type="submit"
                  className="flex-2 py-4 bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 rounded-xl font-bold hover:opacity-90 transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-lg shadow-neutral-950/20 dark:shadow-none"
                >
                  {loading ? 'Submitting...' : 'Confirm Request'}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

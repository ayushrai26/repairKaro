"use client";

import { useState, useEffect } from 'react';
import { RepairRequest } from '@/lib/data';
import { Navbar } from '@/components/navbar';

export default function AdminDashboard() {
  const [requests, setRequests] = useState<RepairRequest[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchRequests = async () => {
    try {
      const res = await fetch('/api/repair');
      const data = await res.json();
      setRequests(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch('/api/repair', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus }),
      });
      if (res.ok) fetchRequests();
    } catch (err) {
      alert('Failed to update status');
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-950 dark:text-white transition-colors duration-300">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">Admin Dashboard</h1>
            <p className="text-neutral-500 mt-2 font-light">Manage incoming repair requests</p>
          </div>
          <button 
            onClick={fetchRequests}
            className="px-6 py-2.5 bg-neutral-100 dark:bg-white/5 border border-neutral-200 dark:border-white/10 rounded-xl hover:bg-neutral-200 dark:hover:bg-white/10 transition-all text-sm font-medium text-neutral-600 dark:text-neutral-300 active:scale-95"
          >
            Refresh List
          </button>
        </div>

        {loading ? (
          <div className="text-center py-20 text-neutral-400">Loading requests...</div>
        ) : requests.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-neutral-200 dark:border-white/10 rounded-3xl">
            <p className="text-neutral-500">No repair requests found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            <div className="hidden lg:grid grid-cols-6 px-6 py-4 text-xs font-bold uppercase tracking-widest text-neutral-400 dark:text-neutral-500 border-b border-neutral-100 dark:border-white/5">
              <span>Customer</span>
              <span>Device</span>
              <span>Problem</span>
              <span className="col-span-2">Address & Contact</span>
              <span>Status</span>
            </div>
            {requests.map((req) => (
              <div 
                key={req.id} 
                className="group relative bg-neutral-50 dark:bg-white/2 border border-neutral-100 dark:border-white/5 p-6 rounded-2xl hover:bg-neutral-100 dark:hover:bg-white/4 transition-all grid grid-cols-1 lg:grid-cols-6 gap-6 items-center shadow-sm hover:shadow-md"
              >
                <div className="space-y-1">
                  <div className="font-semibold">{req.userName}</div>
                  <div className="text-xs text-neutral-400 dark:text-neutral-500">{new Date(req.createdAt).toLocaleDateString()}</div>
                </div>
                
                <div className="text-sm">
                  <span className="text-neutral-400 dark:text-neutral-500">{req.brand}</span>
                  <div className="font-medium">{req.model}</div>
                </div>

                <div className="text-sm">
                  <span className="px-3 py-1 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-full text-xs font-medium border border-indigo-500/20">
                    {req.problem}
                  </span>
                </div>

                <div className="lg:col-span-2 space-y-1">
                  <div className="text-sm text-neutral-600 dark:text-neutral-300 flex items-center gap-2">
                    <span className="text-neutral-400">📍</span> {req.userAddress}
                  </div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-300 flex items-center gap-2">
                    <span className="text-neutral-400">📞</span> {req.userPhone}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                   <select 
                    value={req.status}
                    onChange={(e) => updateStatus(req.id, e.target.value)}
                    className={`text-sm font-semibold rounded-lg px-2 py-1.5 focus:outline-none appearance-none cursor-pointer border transition-all ${
                      req.status === 'Pending' ? 'bg-amber-500/10 text-amber-600 dark:text-amber-500 border-amber-500/20' :
                      req.status === 'In Progress' ? 'bg-blue-500/10 text-blue-600 dark:text-blue-500 border-blue-500/20' :
                      'bg-emerald-500/10 text-emerald-600 dark:text-emerald-500 border-emerald-500/20'
                    }`}
                   >
                     <option value="Pending">Pending</option>
                     <option value="In Progress">In Progress</option>
                     <option value="Completed">Completed</option>
                   </select>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect } from 'react';
import { RepairRequest, Message } from '@/lib/data';
import { useRouter } from 'next/navigation';
import { 
  BarChart3, 
  MessageSquare, 
  Package, 
  Settings, 
  RefreshCw, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  MapPin,
  Phone,
  User,
  Calendar,
  LogOut,
  ChevronRight,
  Menu,
  X,
  Zap,
} from 'lucide-react';

export default function AdminDashboard() {
  const [requests, setRequests] = useState<RepairRequest[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'repairs' | 'messages'>('repairs');
  const [user, setUser] = useState<any>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();

  const fetchSession = async () => {
    try {
      const res = await fetch('/api/auth/session');
      const data = await res.json();
      if (!data.user || data.user.role !== 'ADMIN') {
        router.push('/login');
      } else {
        setUser(data.user);
      }
    } catch (err) {
      router.push('/login');
    }
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const [reqRes, msgRes] = await Promise.all([
        fetch('/api/repair'),
        fetch('/api/messages')
      ]);
      
      if (reqRes.ok) setRequests(await reqRes.json());
      if (msgRes.ok) setMessages(await msgRes.json());
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSession();
    fetchData();
  }, []);

  // Lock body scroll when sidebar open on mobile
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [sidebarOpen]);

  const updateRepairStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch('/api/repair', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus }),
      });
      if (res.ok) {
        setRequests(prev => prev.map(r => r.id === id ? { ...r, status: newStatus as any } : r));
      }
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const updateMessageStatus = async (id: string, status: 'read' | 'unread') => {
    try {
      const res = await fetch('/api/messages', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      });
      if (res.ok) {
        setMessages(prev => prev.map(m => m.id === id ? { ...m, status } : m));
      }
    } catch (err) {
      alert('Failed to update message');
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
  };

  const handleTabSwitch = (tab: 'repairs' | 'messages') => {
    setActiveTab(tab);
    setSidebarOpen(false);
  };

  if (!user && loading) {
    return (
      <div className="min-h-screen bg-[#050508] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-white/10 border-t-indigo-500 rounded-full animate-spin" />
          <p className="text-neutral-500 font-light">Loading Admin Panel...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050508] text-white selection:bg-indigo-500/30">
      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-neutral-900/95 backdrop-blur-xl border-b border-white/5 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-linear-to-br from-indigo-500 to-violet-600 rounded-lg flex items-center justify-center">
            <Zap size={14} className="text-white fill-white" />
          </div>
          <span className="font-bold text-sm">Admin Panel</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={fetchData}
            className="w-9 h-9 flex items-center justify-center rounded-lg bg-white/5 border border-white/10"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          </button>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-9 h-9 flex items-center justify-center rounded-lg bg-white/5 border border-white/10"
          >
            {sidebarOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed left-0 top-0 bottom-0 w-72 bg-neutral-900 border-r border-white/5 z-50 flex flex-col pt-8 lg:pt-8 pb-8 px-6 transition-transform duration-300 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        {/* Logo */}
        <div className="flex items-center gap-2.5 mb-8 px-2">
          <div className="w-9 h-9 bg-linear-to-br from-indigo-500 to-violet-600 rounded-xl flex items-center justify-center">
            <Zap size={17} className="text-white fill-white" />
          </div>
          <span className="text-lg font-bold">
            Repair<span className="text-indigo-400">Karo</span>
          </span>
          {/* Close button on mobile */}
          <button 
            onClick={() => setSidebarOpen(false)} 
            className="lg:hidden ml-auto w-7 h-7 flex items-center justify-center rounded-lg bg-white/5 text-neutral-400"
          >
            <X size={14} />
          </button>
        </div>

        {/* User card */}
        <div className="mb-8 px-2">
          <div className="flex items-center gap-3 p-3 bg-white/5 rounded-2xl border border-white/5">
            <div className="w-10 h-10 rounded-xl bg-linear-to-br from-indigo-500 to-violet-600 flex items-center justify-center font-bold text-lg">
              {user?.name?.[0] || 'A'}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold truncate">{user?.name || 'Admin'}</div>
              <div className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">Administrator</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          <button 
            onClick={() => handleTabSwitch('repairs')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === 'repairs' 
                ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' 
                : 'text-neutral-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <Package size={20} />
            <span className="font-medium">Repair Requests</span>
            {requests.length > 0 && (
              <span className="ml-auto bg-indigo-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                {requests.length}
              </span>
            )}
          </button>
          
          <button 
            onClick={() => handleTabSwitch('messages')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === 'messages' 
                ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' 
                : 'text-neutral-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <MessageSquare size={20} />
            <span className="font-medium">Messages</span>
            {messages.filter(m => m.status === 'unread').length > 0 && (
              <span className="ml-auto bg-indigo-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                {messages.filter(m => m.status === 'unread').length}
              </span>
            )}
          </button>

          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-neutral-400 hover:bg-white/5 hover:text-white transition-all">
            <BarChart3 size={20} />
            <span className="font-medium">Analytics</span>
          </button>
        </nav>

        <div className="mt-auto space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-neutral-400 hover:bg-white/5 hover:text-white transition-all">
            <Settings size={20} />
            <span className="font-medium">Global Settings</span>
          </button>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-all"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout System</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:pl-72 pt-16 lg:pt-0 min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 pb-20 pt-6 lg:pt-10">
          <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8 lg:mb-12">
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
                {activeTab === 'repairs' ? 'Repair Management' : 'Customer Messages'}
              </h1>
              <p className="text-neutral-500 mt-1 lg:mt-2 font-light text-sm lg:text-base">
                {activeTab === 'repairs' 
                  ? 'Monitor and update ongoing mobile repair requests' 
                  : 'Respond to customer inquiries and feedback'}
              </p>
            </div>
            <button 
              onClick={fetchData}
              className="hidden lg:flex items-center gap-2 px-6 py-2.5 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all text-sm font-medium text-neutral-300 active:scale-95"
            >
              <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
              Re-sync Data
            </button>
          </header>

          {loading ? (
            <div className="grid grid-cols-1 gap-4 animate-pulse">
              {[1,2,3].map(i => (
                <div key={i} className="h-32 bg-white/5 border border-white/5 rounded-3xl" />
              ))}
            </div>
          ) : activeTab === 'repairs' ? (
            <div className="space-y-4">
              {requests.length === 0 ? (
                <div className="text-center py-20 lg:py-32 border border-dashed border-white/10 rounded-3xl">
                  <Package className="mx-auto mb-4 text-neutral-700" size={48} />
                  <p className="text-neutral-500">No repair requests available.</p>
                </div>
              ) : (
                requests.map((req) => (
                  <div 
                    key={req.id} 
                    className="group bg-white/2 border border-white/5 p-5 sm:p-8 rounded-3xl hover:bg-white/4 transition-all flex flex-col gap-6 shadow-lg"
                  >
                    <div className="flex-1 space-y-4 w-full">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <div className="flex items-center gap-3">
                          <span className={`w-2 h-2 rounded-full ${
                            req.status === 'Pending' ? 'bg-amber-500' :
                            req.status === 'In Progress' ? 'bg-blue-500' : 'bg-emerald-500'
                          } shadow-[0_0_10px_rgba(0,0,0,0.5)]`} />
                          <span className="text-xs font-bold uppercase tracking-widest text-neutral-500 break-all">Request #{req.id.slice(0, 8).toUpperCase()}</span>
                        </div>
                        <div className="text-xs text-neutral-500 flex items-center gap-2">
                          <Calendar size={12} /> {new Date(req.createdAt).toLocaleDateString()}
                        </div>
                      </div>

                      <div>
                        <h3 className="text-lg sm:text-xl font-bold mb-2">{req.brand} {req.model}</h3>
                        <div className="inline-flex px-3 py-1 bg-indigo-500/10 text-indigo-400 rounded-full text-[10px] font-bold border border-indigo-500/20 uppercase tracking-wider">
                          {req.problem}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                        <div className="flex items-center gap-3 text-sm text-neutral-400">
                          <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                            <User size={14} className="text-neutral-500" />
                          </div>
                          <span className="truncate">{req.userName}</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-neutral-400">
                          <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                            <Phone size={14} className="text-neutral-500" />
                          </div>
                          <span>{req.userPhone}</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-neutral-400 sm:col-span-2">
                          <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                            <MapPin size={14} className="text-neutral-500" />
                          </div>
                          <span className="wrap-break-word">{req.userAddress}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 w-full sm:w-48 pt-4 border-t border-white/5 sm:border-t-0 sm:border-l sm:pl-8 sm:ml-auto sm:pt-0">
                      <label className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Update State</label>
                      <select 
                        value={req.status}
                        onChange={(e) => updateRepairStatus(req.id, e.target.value)}
                        className={`w-full text-sm font-bold rounded-xl px-4 py-3 focus:outline-none appearance-none cursor-pointer border transition-all ${
                          req.status === 'Pending' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' :
                          req.status === 'In Progress' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' :
                          'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </div>
                  </div>
                ))
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {messages.length === 0 ? (
                <div className="text-center py-20 lg:py-32 border border-dashed border-white/10 rounded-3xl">
                  <MessageSquare className="mx-auto mb-4 text-neutral-700" size={48} />
                  <p className="text-neutral-500">No messages found.</p>
                </div>
              ) : (
                messages.map((msg) => (
                  <div 
                    key={msg.id} 
                    className={`group border p-5 sm:p-8 rounded-3xl transition-all shadow-lg ${
                      msg.status === 'unread' 
                        ? 'bg-indigo-500/2 border-indigo-500/20 ring-1 ring-indigo-500/20' 
                        : 'bg-white/2 border-white/5'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-3 mb-4 sm:mb-6">
                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center font-bold text-base sm:text-lg shrink-0 ${
                          msg.status === 'unread' ? 'bg-indigo-500 text-white' : 'bg-white/10 text-neutral-400'
                        }`}>
                          {msg.name[0]}
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-base sm:text-lg font-bold truncate">{msg.name}</h3>
                          <p className="text-sm text-neutral-500 truncate">{msg.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 sm:flex-col sm:items-end shrink-0">
                        <div className="text-xs text-neutral-500 flex items-center gap-2">
                          <Clock size={12} /> {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                        {msg.status === 'unread' && (
                          <span className="px-2 py-0.5 bg-indigo-500 text-white text-[10px] font-bold rounded-full uppercase tracking-tighter">New</span>
                        )}
                      </div>
                    </div>

                    <div className="mb-4 sm:mb-6">
                      <div className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2">Subject: {msg.subject}</div>
                      <p className="text-neutral-300 leading-relaxed font-light text-sm sm:text-base">
                        {msg.message}
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-4 sm:pt-6 border-t border-white/5">
                      <button 
                        onClick={() => updateMessageStatus(msg.id, msg.status === 'read' ? 'unread' : 'read')}
                        className="text-xs font-semibold text-neutral-500 hover:text-white transition-colors flex items-center gap-2"
                      >
                        {msg.status === 'read' ? <AlertCircle size={14} /> : <CheckCircle2 size={14} />}
                        Mark as {msg.status === 'read' ? 'Unread' : 'Read'}
                      </button>
                      <button className="text-sm font-bold text-indigo-400 flex items-center gap-1 group">
                        Reply Now <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

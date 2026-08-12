const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

import { motion } from 'framer-motion';
import { LayoutDashboard, FileText, CreditCard, MessageSquare, Bell, Calendar, Clock, ArrowRight, Loader2, Ticket, CircleDot } from 'lucide-react';
import { company } from '@/lib/data';

const statusColors = {
  submitted: 'text-blue-400 bg-blue-500/10',
  reviewing: 'text-amber-400 bg-amber-500/10',
  approved: 'text-emerald-400 bg-emerald-500/10',
  in_progress: 'text-violet-400 bg-violet-500/10',
  completed: 'text-emerald-400 bg-emerald-500/10',
  open: 'text-blue-400 bg-blue-500/10',
  in_progress: 'text-amber-400 bg-amber-500/10',
  resolved: 'text-emerald-400 bg-emerald-500/10',
};

function SidebarItem({ icon: Icon, label, active, onClick, badge }) {
  return (
    <button onClick={onClick} className={`flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${active ? 'bg-accent/10 text-accent' : 'text-muted-foreground hover:text-foreground hover:bg-card/40'}`}>
      <Icon className="h-4 w-4" /> {label}
      {badge && <span className="ml-auto rounded-full bg-accent/20 px-2 py-0.5 text-xs text-accent">{badge}</span>}
    </button>
  );
}

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [requests, setRequests] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('requests');
  const [showTicket, setShowTicket] = useState(false);
  const [ticketForm, setTicketForm] = useState({ subject: '', description: '', priority: 'medium', category: 'general' });

  useEffect(() => {
    (async () => {
      try {
        const u = await db.auth.me();
        setUser(u);
        const reqs = await db.entities.ClientRequest.filter({}, '-created_date');
        setRequests(reqs);
        const tix = await db.entities.SupportTicket.filter({}, '-created_date');
        setTickets(tix);
      } catch (e) {
        // ignore
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const createTicket = async () => {
    if (!ticketForm.subject || !ticketForm.description) return;
    const t = await db.entities.SupportTicket.create(ticketForm);
    setTickets((prev) => [t, ...prev]);
    setTicketForm({ subject: '', description: '', priority: 'medium', category: 'general' });
    setShowTicket(false);
  };

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>;
  }

  const inputCls = 'w-full rounded-xl border border-border bg-card/40 px-4 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-accent/50';

  return (
    <div className="flex min-h-screen pt-16">
      {/* Sidebar */}
      <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 flex-col border-r border-border/40 bg-card/20 p-4 lg:flex">
        <div className="mb-6 flex items-center gap-3 px-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-accent/30 to-cyan-400/20 text-sm font-bold">
            {user?.full_name?.[0] || user?.email?.[0]?.toUpperCase() || 'U'}
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-medium">{user?.full_name || 'Client'}</div>
            <div className="truncate text-xs text-muted-foreground">{user?.email}</div>
          </div>
        </div>
        <nav className="flex flex-col gap-1">
          <SidebarItem icon={LayoutDashboard} label="Overview" active={tab === 'overview'} onClick={() => setTab('overview')} />
          <SidebarItem icon={FileText} label="Requests" active={tab === 'requests'} onClick={() => setTab('requests')} badge={requests.length} />
          <SidebarItem icon={CreditCard} label="Invoices" active={tab === 'invoices'} onClick={() => setTab('invoices')} />
          <SidebarItem icon={Ticket} label="Support" active={tab === 'support'} onClick={() => setTab('support')} badge={tickets.length} />
          <SidebarItem icon={Calendar} label="Meetings" active={tab === 'meetings'} onClick={() => setTab('meetings')} />
          <SidebarItem icon={Bell} label="Notifications" active={tab === 'notifications'} onClick={() => setTab('notifications')} />
        </nav>
        <div className="mt-auto">
          <button onClick={() => db.auth.logout('/')} className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6 lg:p-10">
        <div className="mx-auto max-w-5xl">
          {/* Mobile tabs */}
          <div className="mb-6 flex gap-2 overflow-x-auto lg:hidden">
            {['overview', 'requests', 'invoices', 'support', 'meetings'].map((t) => (
              <button key={t} onClick={() => setTab(t)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium capitalize transition-colors ${tab === t ? 'bg-accent/10 text-accent' : 'text-muted-foreground'}`}>{t}</button>
            ))}
          </div>

          {tab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Welcome back{user?.full_name ? `, ${user.full_name.split(' ')[0]}` : ''}.</h1>
                <p className="mt-1 text-muted-foreground">Here is the pulse on your projects.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { label: 'Active Requests', value: requests.length, icon: FileText, color: 'text-blue-400 bg-blue-500/10' },
                  { label: 'Open Tickets', value: tickets.length, icon: Ticket, color: 'text-amber-400 bg-amber-500/10' },
                  { label: 'Sprint Status', value: 'Week 3', icon: CircleDot, color: 'text-emerald-400 bg-emerald-500/10' },
                ].map((s) => {
                  const Icon = s.icon;
                  return (
                    <div key={s.label} className="rounded-2xl border border-border/50 bg-card/30 p-5">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${s.color}`}><Icon className="h-5 w-5" /></div>
                      <div className="mt-4 text-2xl font-bold">{s.value}</div>
                      <div className="text-sm text-muted-foreground">{s.label}</div>
                    </div>
                  );
                })}
              </div>
              {/* Timeline */}
              <div className="rounded-2xl border border-border/50 bg-card/30 p-6">
                <h3 className="font-semibold">Project Timeline</h3>
                <div className="mt-4 space-y-4">
                  {['Discovery & Architecture', 'Design Sprint', 'Development Sprint 1', 'Development Sprint 2', 'QA & Launch'].map((phase, i) => (
                    <div key={phase} className="flex items-center gap-3">
                      <div className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${i < 2 ? 'bg-emerald-500/15 text-emerald-400' : i === 2 ? 'bg-accent/15 text-accent' : 'border border-border text-muted-foreground'}`}>
                        {i < 2 ? '✓' : i + 1}
                      </div>
                      <span className={`text-sm ${i <= 2 ? 'font-medium' : 'text-muted-foreground'}`}>{phase}</span>
                      {i === 2 && <span className="ml-auto rounded-full bg-accent/10 px-2.5 py-0.5 text-xs text-accent">In Progress</span>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'requests' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold tracking-tight">Project Requests</h1>
                <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent/90">New Request <ArrowRight className="h-4 w-4" /></Link>
              </div>
              {requests.length === 0 ? (
                <div className="rounded-2xl border border-border/50 bg-card/30 p-12 text-center">
                  <FileText className="mx-auto h-10 w-10 text-muted-foreground/40" />
                  <p className="mt-4 text-muted-foreground">No requests yet. Start a new project to see it here.</p>
                </div>
              ) : (
                requests.map((r) => (
                  <div key={r.id} className="rounded-2xl border border-border/50 bg-card/30 p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm font-medium text-accent">{r.request_id || 'NXL-—'}</span>
                          <span className={`rounded-full px-2.5 py-0.5 text-xs capitalize ${statusColors[r.status] || 'bg-muted text-muted-foreground'}`}>{r.status?.replace('_', ' ')}</span>
                        </div>
                        <h3 className="mt-2 font-semibold">{r.project_type || 'Project'}</h3>
                        <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{r.description}</p>
                      </div>
                      <span className="shrink-0 text-xs text-muted-foreground">{new Date(r.created_date).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'invoices' && (
            <div className="space-y-4">
              <h1 className="text-2xl font-bold tracking-tight">Invoices</h1>
              <div className="rounded-2xl border border-border/50 bg-card/30 p-12 text-center">
                <CreditCard className="mx-auto h-10 w-10 text-muted-foreground/40" />
                <p className="mt-4 text-muted-foreground">No invoices yet. They will appear here once your project kicks off.</p>
              </div>
            </div>
          )}

          {tab === 'support' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold tracking-tight">Support Tickets</h1>
                <button onClick={() => setShowTicket((s) => !s)} className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent/90">New Ticket <Ticket className="h-4 w-4" /></button>
              </div>
              {showTicket && (
                <div className="space-y-3 rounded-2xl border border-border/50 bg-card/30 p-5">
                  <input value={ticketForm.subject} onChange={(e) => setTicketForm((f) => ({ ...f, subject: e.target.value }))} placeholder="Subject" className={inputCls} />
                  <textarea value={ticketForm.description} onChange={(e) => setTicketForm((f) => ({ ...f, description: e.target.value }))} rows={3} placeholder="Describe your issue..." className={inputCls} />
                  <div className="flex gap-3">
                    <select value={ticketForm.priority} onChange={(e) => setTicketForm((f) => ({ ...f, priority: e.target.value }))} className={inputCls}>
                      <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option><option value="urgent">Urgent</option>
                    </select>
                    <select value={ticketForm.category} onChange={(e) => setTicketForm((f) => ({ ...f, category: e.target.value }))} className={inputCls}>
                      <option value="technical">Technical</option><option value="billing">Billing</option><option value="general">General</option><option value="feature_request">Feature Request</option>
                    </select>
                    <button onClick={createTicket} className="rounded-xl bg-accent px-5 py-2.5 text-sm font-medium text-white">Create</button>
                  </div>
                </div>
              )}
              {tickets.length === 0 ? (
                <div className="rounded-2xl border border-border/50 bg-card/30 p-12 text-center">
                  <Ticket className="mx-auto h-10 w-10 text-muted-foreground/40" />
                  <p className="mt-4 text-muted-foreground">No tickets yet. Create one to get support.</p>
                </div>
              ) : (
                tickets.map((t) => (
                  <div key={t.id} className="flex items-start justify-between rounded-2xl border border-border/50 bg-card/30 p-5">
                    <div>
                      <h3 className="font-semibold">{t.subject}</h3>
                      <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{t.description}</p>
                    </div>
                    <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs capitalize ${statusColors[t.status] || 'bg-muted'}`}>{t.status?.replace('_', ' ')}</span>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'meetings' && (
            <div className="space-y-4">
              <h1 className="text-2xl font-bold tracking-tight">Meetings</h1>
              <div className="rounded-2xl border border-border/50 bg-card/30 p-12 text-center">
                <Calendar className="mx-auto h-10 w-10 text-muted-foreground/40" />
                <p className="mt-4 text-muted-foreground">No meetings scheduled. Your project manager will reach out to set up the next sprint review.</p>
              </div>
            </div>
          )}

          {tab === 'notifications' && (
            <div className="space-y-4">
              <h1 className="text-2xl font-bold tracking-tight">Notifications</h1>
              <div className="rounded-2xl border border-border/50 bg-card/30 p-12 text-center">
                <Bell className="mx-auto h-10 w-10 text-muted-foreground/40" />
                <p className="mt-4 text-muted-foreground">You are all caught up. No new notifications.</p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
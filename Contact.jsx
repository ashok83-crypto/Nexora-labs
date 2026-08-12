const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

import { Lock, ArrowRight, ArrowLeft, Check, CheckCircle2, Loader2, FileText, ShieldCheck } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/ui/Reveal';
import MagneticButton from '@/components/ui/MagneticButton';

const projectTypes = ['Web Application', 'Mobile App', 'AI Integration', 'Automation', 'Dashboard/CRM/ERP', 'Website', 'SaaS Platform', 'API Development', 'Cloud/DevOps', 'Other'];
const budgets = ['Under $10K', '$10K–$25K', '$25K–$50K', '$50K–$100K', '$100K+'];
const timelines = ['ASAP', '1–2 months', '3–4 months', '6+ months', 'Flexible'];
const priorities = ['Low', 'Medium', 'High', 'Critical'];
const contactMethods = ['Email', 'Phone', 'Video Call', 'Slack/Chat'];

const initialForm = {
  full_name: '', company_name: '', email: '', phone: '', country: '', business_type: '',
  project_type: '', budget_range: '', timeline: '', description: '', required_features: '',
  reference_websites: '', preferred_tech_stack: '', priority_level: 'Medium',
  preferred_contact_method: 'Email', meeting_availability: '', agreed_to_terms: false,
};

function AuthGate() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16 lg:px-10">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-border/50 bg-card/30 p-10 text-center lg:p-16">
          <div className="absolute left-1/2 top-0 h-40 w-40 -translate-x-1/2 rounded-full bg-accent/20 blur-[80px]" />
          <div className="relative">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 text-accent">
              <Lock className="h-8 w-8" />
            </div>
            <h2 className="mt-6 text-3xl font-bold tracking-tight">Create your account to start working with us.</h2>
            <p className="mt-3 text-muted-foreground">To engineer your vision, we must first establish a secure connection. Sign in to access the project configurator and client dashboard.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <MagneticButton to="/register" variant="primary">Email Sign Up <ArrowRight className="h-4 w-4" /></MagneticButton>
              <MagneticButton to="/login" variant="secondary">Login</MagneticButton>
            </div>
            <div className="mt-6 flex items-center justify-center gap-6 text-sm text-muted-foreground">
              <Link to="/login" className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors">
                <ShieldCheck className="h-4 w-4" /> Continue with Google
              </Link>
              <Link to="/login" className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors">
                <FileText className="h-4 w-4" /> Continue with GitHub
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

function Field({ label, children, required }) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}{required && <span className="text-accent"> *</span>}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

const inputCls = 'w-full rounded-xl border border-border bg-card/40 px-4 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-accent/50 focus:ring-2 focus:ring-accent/20';
const btnCls = 'rounded-xl border border-border bg-card/40 px-3 py-2 text-sm outline-none transition-colors hover:border-accent/40 data-[active=true]:border-accent data-[active=true]:bg-accent/10 data-[active=true]:text-accent';

export default function Contact() {
  const [authed, setAuthed] = useState(null);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    db.auth.isAuthenticated().then(setAuthed).catch(() => setAuthed(false));
  }, []);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const steps = ['Project', 'About You', 'Requirements', 'Review'];

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const requestId = `NXL-${Date.now().toString(36).toUpperCase().slice(-6)}`;
      await db.entities.ClientRequest.create({ ...form, request_id: requestId });
      setSuccess(requestId);
    } catch (e) {
      alert('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (authed === null) {
    return <div className="flex min-h-[60vh] items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>;
  }

  if (success) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-24 text-center lg:px-10">
        <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 15 }} className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
          <CheckCircle2 className="h-10 w-10" />
        </motion.div>
        <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-6 text-3xl font-bold tracking-tight">Request received.</motion.h2>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-3 text-muted-foreground">Your project specification has been compiled. Our team will review it within 24 hours.</motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-8 inline-block rounded-2xl border border-border/60 bg-card/40 px-8 py-4">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">Build ID</div>
          <div className="mt-1 font-mono text-2xl font-bold text-accent">{success}</div>
        </motion.div>
        <div className="mt-8 flex justify-center gap-3">
          <MagneticButton to="/dashboard" variant="primary">Go to Dashboard <ArrowRight className="h-4 w-4" /></MagneticButton>
          <MagneticButton to="/" variant="secondary">Back Home</MagneticButton>
        </div>
      </div>
    );
  }

  if (!authed) {
    return (
      <>
        <PageHeader label="Contact" title="Start a project." subtitle="Tell us what you are building. We respond within 24 hours with a path forward." />
        <AuthGate />
      </>
    );
  }

  const canNext = step === 0 ? form.project_type && form.budget_range && form.timeline && form.description
    : step === 1 ? form.full_name && form.email
    : step === 2 ? form.required_features
    : form.agreed_to_terms;

  return (
    <>
      <PageHeader label="Contact" title="Project Configurator" subtitle="Specify your vision. The more detail you provide, the more precise our proposal." />

      <div className="mx-auto max-w-3xl px-6 pb-24 lg:px-10">
        {/* Steps */}
        <div className="mb-10 flex items-center justify-between">
          {steps.map((s, i) => (
            <div key={s} className="flex flex-1 items-center">
              <div className={`flex h-9 w-9 items-center justify-center rounded-full border text-sm font-medium transition-all ${i <= step ? 'border-accent bg-accent/10 text-accent' : 'border-border text-muted-foreground'}`}>
                {i < step ? <Check className="h-4 w-4" /> : i + 1}
              </div>
              {i < steps.length - 1 && <div className={`h-px flex-1 ${i < step ? 'bg-accent/40' : 'bg-border'}`} />}
            </div>
          ))}
        </div>

        <Reveal>
          <div className="rounded-2xl border border-border/50 bg-card/30 p-6 lg:p-8">
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div key="s0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
                  <h3 className="text-lg font-semibold">Project Details</h3>
                  <Field label="Project Type" required>
                    <div className="flex flex-wrap gap-2">
                      {projectTypes.map((t) => <button key={t} data-active={form.project_type === t} onClick={() => set('project_type', t)} className={btnCls}>{t}</button>)}
                    </div>
                  </Field>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Budget Range" required>
                      <select value={form.budget_range} onChange={(e) => set('budget_range', e.target.value)} className={inputCls}>
                        <option value="">Select budget</option>
                        {budgets.map((b) => <option key={b} value={b}>{b}</option>)}
                      </select>
                    </Field>
                    <Field label="Timeline" required>
                      <select value={form.timeline} onChange={(e) => set('timeline', e.target.value)} className={inputCls}>
                        <option value="">Select timeline</option>
                        {timelines.map((t) => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </Field>
                  </div>
                  <Field label="Project Description" required>
                    <textarea value={form.description} onChange={(e) => set('description', e.target.value)} rows={4} placeholder="Describe what you want to build..." className={inputCls} />
                  </Field>
                </motion.div>
              )}
              {step === 1 && (
                <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
                  <h3 className="text-lg font-semibold">About You</h3>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Full Name" required><input value={form.full_name} onChange={(e) => set('full_name', e.target.value)} className={inputCls} /></Field>
                    <Field label="Company Name"><input value={form.company_name} onChange={(e) => set('company_name', e.target.value)} className={inputCls} /></Field>
                    <Field label="Email" required><input type="email" value={form.email} onChange={(e) => set('email', e.target.value)} className={inputCls} /></Field>
                    <Field label="Phone Number"><input value={form.phone} onChange={(e) => set('phone', e.target.value)} className={inputCls} /></Field>
                    <Field label="Country"><input value={form.country} onChange={(e) => set('country', e.target.value)} className={inputCls} /></Field>
                    <Field label="Business Type"><input value={form.business_type} onChange={(e) => set('business_type', e.target.value)} placeholder="Startup, Enterprise, etc." className={inputCls} /></Field>
                  </div>
                </motion.div>
              )}
              {step === 2 && (
                <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
                  <h3 className="text-lg font-semibold">Requirements</h3>
                  <Field label="Required Features" required>
                    <textarea value={form.required_features} onChange={(e) => set('required_features', e.target.value)} rows={4} placeholder="List the key features you need..." className={inputCls} />
                  </Field>
                  <Field label="Reference Websites">
                    <textarea value={form.reference_websites} onChange={(e) => set('reference_websites', e.target.value)} rows={2} placeholder="URLs of sites/apps you admire..." className={inputCls} />
                  </Field>
                  <Field label="Preferred Tech Stack"><input value={form.preferred_tech_stack} onChange={(e) => set('preferred_tech_stack', e.target.value)} placeholder="React, Node.js, AWS, etc." className={inputCls} /></Field>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Priority Level">
                      <select value={form.priority_level} onChange={(e) => set('priority_level', e.target.value)} className={inputCls}>
                        {priorities.map((p) => <option key={p} value={p}>{p}</option>)}
                      </select>
                    </Field>
                    <Field label="Preferred Contact Method">
                      <select value={form.preferred_contact_method} onChange={(e) => set('preferred_contact_method', e.target.value)} className={inputCls}>
                        {contactMethods.map((c) => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </Field>
                  </div>
                  <Field label="Meeting Availability"><input value={form.meeting_availability} onChange={(e) => set('meeting_availability', e.target.value)} placeholder="e.g. Weekdays 9–5 PT" className={inputCls} /></Field>
                </motion.div>
              )}
              {step === 3 && (
                <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
                  <h3 className="text-lg font-semibold">Review & Submit</h3>
                  <div className="space-y-3 rounded-xl border border-border/60 bg-background/40 p-5 text-sm">
                    {Object.entries({ 'Project Type': form.project_type, Budget: form.budget_range, Timeline: form.timeline, Name: form.full_name, Company: form.company_name, Email: form.email, Phone: form.phone, Country: form.country, Priority: form.priority_level, Contact: form.preferred_contact_method }).filter(([, v]) => v).map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-4 border-b border-border/40 pb-2 last:border-0">
                        <span className="text-muted-foreground">{k}</span>
                        <span className="text-right font-medium">{v}</span>
                      </div>
                    ))}
                  </div>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" checked={form.agreed_to_terms} onChange={(e) => set('agreed_to_terms', e.target.checked)} className="mt-0.5 h-4 w-4 rounded border-border accent-accent" />
                    <span className="text-sm text-muted-foreground">I agree to the <Link to="/terms" className="text-accent hover:underline">Terms of Service</Link> and <Link to="/privacy" className="text-accent hover:underline">Privacy Policy</Link>.</span>
                  </label>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-8 flex items-center justify-between">
              <button onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className="inline-flex items-center gap-2 rounded-full border border-border/60 px-5 py-2.5 text-sm font-medium transition-colors hover:text-foreground disabled:opacity-30">
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
              {step < 3 ? (
                <button onClick={() => setStep((s) => s + 1)} disabled={!canNext} className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-white transition-all hover:bg-accent/90 disabled:opacity-30">
                  Next <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button onClick={handleSubmit} disabled={!canNext || loading} className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-white transition-all hover:bg-accent/90 disabled:opacity-30">
                  {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Compiling...</> : <>Submit Request <Check className="h-4 w-4" /></>}
                </button>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </>
  );
}
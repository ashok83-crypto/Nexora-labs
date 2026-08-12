import { ArrowRight, Check, Clock, Gauge } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/ui/Reveal';
import GlowCard from '@/components/ui/GlowCard';
import MagneticButton from '@/components/ui/MagneticButton';
import { services } from '@/lib/data';

const complexityColors = { Low: 'text-emerald-400 bg-emerald-500/10', Medium: 'text-amber-400 bg-amber-500/10', High: 'text-rose-400 bg-rose-500/10' };

export default function Services() {
  return (
    <>
      <PageHeader label="Services" title="Capability Matrix" subtitle="Nine disciplines that cover the full software lifecycle — from first whiteboard sketch to scaling millions of users." />

      <section className="pb-24 lg:pb-32">
        <div className="mx-auto max-w-7xl space-y-6 px-6 lg:px-10">
          {services.map((s, i) => {
            const Icon = s.icon;
            const reversed = i % 2 === 1;
            return (
              <Reveal key={s.name} delay={i * 0.04}>
                <GlowCard className="overflow-hidden">
                  <div className={`grid gap-8 p-8 lg:grid-cols-[1fr_1.2fr] lg:p-12 ${reversed ? 'lg:[direction:rtl]' : ''}`}>
                    <div className="[direction:ltr]">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                        <Icon className="h-7 w-7" />
                      </div>
                      <h2 className="mt-6 text-2xl font-bold tracking-tight sm:text-3xl">{s.name}</h2>
                      <p className="mt-1 text-sm font-medium text-accent">{s.tagline}</p>
                      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                      <div className="mt-6 flex flex-wrap gap-3">
                        <div className="flex items-center gap-2 rounded-full border border-border/60 px-3 py-1.5 text-xs">
                          <Clock className="h-3.5 w-3.5 text-muted-foreground" /> {s.timeline}
                        </div>
                        <div className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs ${complexityColors[s.complexity]}`}>
                          <Gauge className="h-3.5 w-3.5" /> {s.complexity} complexity
                        </div>
                      </div>
                    </div>

                    <div className="[direction:ltr]">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Features</h4>
                      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {s.features.map((f) => (
                          <div key={f} className="flex items-center gap-2 text-sm">
                            <Check className="h-4 w-4 shrink-0 text-accent" /> {f}
                          </div>
                        ))}
                      </div>
                      <h4 className="mt-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Technology</h4>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {s.tech.map((t) => (
                          <span key={t} className="rounded-full border border-border/60 bg-card/40 px-3 py-1 text-xs">{t}</span>
                        ))}
                      </div>
                      <h4 className="mt-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Benefits</h4>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {s.benefits.map((b) => (
                          <span key={b} className="rounded-full bg-accent/10 px-3 py-1 text-xs text-accent">{b}</span>
                        ))}
                      </div>
                      <div className="mt-8">
                        <MagneticButton to="/contact" variant="outline" className="!px-5 !py-2.5 !text-xs">Start with {s.name} <ArrowRight className="h-3.5 w-3.5" /></MagneticButton>
                      </div>
                    </div>
                  </div>
                </GlowCard>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
import { Target, Eye, Heart, Cpu } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/ui/Reveal';
import AnimatedText from '@/components/ui/AnimatedText';
import CTA from '@/components/home/CTA';
import { milestones, values, technologies } from '@/lib/data';

export default function About() {
  return (
    <>
      <PageHeader label="About us" title="Engineering as a craft." subtitle="We are a senior-only software studio obsessed with building things that last. No agencies, no middlemen — just engineers who ship." />

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { icon: Target, title: 'Mission', text: 'To engineer software that gives our clients an unfair advantage — building products that are faster, smarter, and more beautiful than anything they could build alone.' },
              { icon: Eye, title: 'Vision', text: 'A world where every business, regardless of size, has access to world-class engineering talent and infrastructure that scales infinitely.' },
              { icon: Heart, title: 'Philosophy', text: 'Complexity is a cost. Simplicity is a feature. We distill hard problems into elegant solutions through relentless iteration and senior craftsmanship.' },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={i * 0.1}>
                  <div className="h-full rounded-2xl border border-border/50 bg-card/30 p-8">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent"><Icon className="h-6 w-6" /></div>
                    <h3 className="mt-5 text-xl font-bold">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <Reveal className="text-center">
            <span className="text-sm font-medium text-accent">Our journey</span>
            <h2 className="mt-4 text-4xl font-bold tracking-tight"><AnimatedText text="From two people to a global studio." /></h2>
          </Reveal>
          <div className="mt-16 relative">
            <div className="absolute left-4 top-0 h-full w-px bg-border md:left-1/2" />
            {milestones.map((m, i) => (
              <Reveal key={m.year} delay={i * 0.08}>
                <div className={`relative mb-12 flex gap-6 md:gap-0 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  <div className="hidden md:block md:w-1/2" />
                  <div className="absolute left-4 top-1.5 z-10 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-accent bg-background md:left-1/2" />
                  <div className={`ml-10 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pl-12' : 'md:pr-12 md:text-right'}`}>
                    <div className="inline-flex items-center rounded-full bg-accent/10 px-3 py-1 text-sm font-semibold text-accent">{m.year}</div>
                    <h3 className="mt-3 text-xl font-bold">{m.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{m.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="text-center">
            <span className="text-sm font-medium text-accent">What we value</span>
            <h2 className="mt-4 text-4xl font-bold tracking-tight"><AnimatedText text="Principles that guide every commit." /></h2>
          </Reveal>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.title} delay={i * 0.05}>
                  <div className="h-full rounded-2xl border border-border/50 bg-card/30 p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent"><Icon className="h-5 w-5" /></div>
                    <h3 className="mt-4 font-semibold">{v.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tech specialization */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="text-center">
            <div className="inline-flex items-center gap-2 text-sm font-medium text-accent"><Cpu className="h-4 w-4" /> Technologies we master</div>
            <h2 className="mt-4 text-4xl font-bold tracking-tight"><AnimatedText text="The modern stack, deeply." /></h2>
          </Reveal>
          <div className="mt-14 flex flex-wrap justify-center gap-3">
            {technologies.map((t, i) => (
              <Reveal key={t} delay={i * 0.03}>
                <span className="rounded-full border border-border/60 bg-card/40 px-5 py-2.5 text-sm font-medium transition-colors hover:border-accent/40 hover:text-accent">{t}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
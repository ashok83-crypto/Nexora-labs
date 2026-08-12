import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import GlowCard from '@/components/ui/GlowCard';
import AnimatedText from '@/components/ui/AnimatedText';
import MagneticButton from '@/components/ui/MagneticButton';
import { services } from '@/lib/data';

export default function ServicesPreview() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <Reveal><span className="text-sm font-medium text-accent">What we do</span></Reveal>
          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            <AnimatedText text="Everything you need to ship." />
          </h2>
          <Reveal delay={0.1}><p className="mt-4 text-lg text-muted-foreground">Nine disciplines, one team. From first commit to scaling millions of users.</p></Reveal>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.name} delay={i * 0.05}>
                <Link to="/services">
                  <GlowCard className="h-full p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                        <Icon className="h-5 w-5" />
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground/40 transition-all group-hover:text-accent" />
                    </div>
                    <h3 className="mt-5 text-lg font-semibold">{s.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.tagline}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {s.tech.slice(0, 3).map((t) => (
                        <span key={t} className="rounded-full border border-border/60 px-2.5 py-0.5 text-xs text-muted-foreground">{t}</span>
                      ))}
                    </div>
                  </GlowCard>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2} className="mt-12 flex justify-center">
          <MagneticButton to="/services" variant="outline">Explore all services <ArrowUpRight className="h-4 w-4" /></MagneticButton>
        </Reveal>
      </div>
    </section>
  );
}
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import AnimatedText from '@/components/ui/AnimatedText';
import MagneticButton from '@/components/ui/MagneticButton';
import { projects } from '@/lib/data';

export default function PortfolioPreview() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Reveal><span className="text-sm font-medium text-accent">Selected work</span></Reveal>
            <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              <AnimatedText text="Built to scale, shipped to impress." />
            </h2>
          </div>
          <Reveal delay={0.1}>
            <MagneticButton to="/portfolio" variant="outline">View all projects <ArrowUpRight className="h-4 w-4" /></MagneticButton>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <Link to="/portfolio" className="group block overflow-hidden rounded-2xl border border-border/50 bg-card/30 transition-all hover:border-accent/30">
                <div className="relative aspect-[4/3] overflow-hidden">
                  {p.image ? (
                    <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  ) : (
                    <div className={`h-full w-full bg-gradient-to-br ${p.gradient}`} />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                  <span className="absolute right-3 top-3 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-400 backdrop-blur">{p.status}</span>
                </div>
                <div className="p-6">
                  <span className="text-xs text-muted-foreground">{p.category}</span>
                  <h3 className="mt-1 text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.tech.slice(0, 3).map((t) => (
                      <span key={t} className="rounded-full border border-border/60 px-2.5 py-0.5 text-xs text-muted-foreground">{t}</span>
                    ))}
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
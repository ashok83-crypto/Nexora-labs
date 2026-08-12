import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/ui/Reveal';
import { projects } from '@/lib/data';
import CTA from '@/components/home/CTA';

const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];

export default function Portfolio() {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <PageHeader label="Portfolio" title="Work that ships." subtitle="A selection of platforms, products, and systems we have engineered for clients across fintech, healthcare, commerce, and enterprise." />

      <section className="pb-24 lg:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {/* Filters */}
          <Reveal className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${filter === cat ? 'border-accent bg-accent/10 text-accent' : 'border-border/60 text-muted-foreground hover:text-foreground'}`}
              >
                {cat}
              </button>
            ))}
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {filtered.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <motion.div layout className="group overflow-hidden rounded-2xl border border-border/50 bg-card/30 transition-all hover:border-accent/30">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {p.image ? (
                      <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    ) : (
                      <div className={`h-full w-full bg-gradient-to-br ${p.gradient}`} />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 flex items-center gap-2">
                      <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-400 backdrop-blur">{p.status}</span>
                      <span className="rounded-full border border-border/60 bg-background/60 px-2.5 py-0.5 text-xs text-muted-foreground backdrop-blur">{p.year}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <span className="text-xs text-muted-foreground">{p.category}</span>
                    <div className="mt-1 flex items-center justify-between">
                      <h3 className="text-xl font-bold">{p.title}</h3>
                      <ArrowUpRight className="h-5 w-5 text-muted-foreground/40 transition-all group-hover:text-accent" />
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.tech.map((t) => (
                        <span key={t} className="rounded-full border border-border/60 px-2.5 py-0.5 text-xs text-muted-foreground">{t}</span>
                      ))}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2 border-t border-border/40 pt-4">
                      {p.features.map((f) => (
                        <span key={f} className="flex items-center gap-1 text-xs text-muted-foreground"><Check className="h-3 w-3 text-accent" /> {f}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
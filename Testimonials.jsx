import { Quote, Star } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';
import Reveal from '@/components/ui/Reveal';
import AnimatedText from '@/components/ui/AnimatedText';
import { testimonials } from '@/lib/data';

function TestimonialCard({ t }) {
  return (
    <figure className="group flex w-[330px] shrink-0 flex-col rounded-2xl border border-border/50 bg-card/40 p-6 backdrop-blur-sm transition-colors hover:border-accent/40 sm:w-[400px]">
      <div className="flex items-center justify-between">
        <Quote className="h-7 w-7 text-accent/40" />
        <div className="flex gap-0.5">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className={cn('h-3.5 w-3.5', i < t.rating ? 'fill-accent/60 text-accent/60' : 'fill-muted-foreground/15 text-muted-foreground/20')} />
          ))}
        </div>
      </div>
      <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-foreground/90">
        “{t.quote}”
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-border/50 pt-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-accent/30 to-cyan-400/20 text-xs font-semibold">
          {t.name.split(' ').map((n) => n[0]).join('')}
        </div>
        <div>
          <div className="text-sm font-medium">{t.name}</div>
          <div className="text-xs text-muted-foreground">{t.role} · {t.company}</div>
        </div>
      </figcaption>
    </figure>
  );
}

function Row({ items, reverse = false, speed = 55 }) {
  const reduceMotion = useReducedMotion();
  return (
    <div className="mask-fade-edges overflow-hidden">
      <div
        className="flex w-max gap-5 py-2 hover:[animation-play-state:paused]"
        style={reduceMotion ? undefined : { animation: `marquee ${speed}s linear infinite`, animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        {[...items, ...items].map((t, i) => (
          <TestimonialCard key={i} t={t} />
        ))}
      </div>
    </div>
  );
}

export default function Testimonials() {
  const half = Math.ceil(testimonials.length / 2);
  const top = testimonials.slice(0, half);
  const bottom = testimonials.slice(half);

  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <Reveal><span className="text-sm font-medium text-accent">Client stories</span></Reveal>
          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            <AnimatedText text="Honest words from the people we build with." />
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-5 text-lg text-muted-foreground">
              No curated marketing fluff. Real feedback — the wins, the friction, and where we earned our keep.
            </p>
          </Reveal>
        </div>
      </div>
      <div className="mt-14 flex flex-col gap-5">
        <Row items={top} speed={55} />
        <Row items={bottom} reverse speed={65} />
      </div>
    </section>
  );
}
import Reveal from '@/components/ui/Reveal';
import AnimatedText from '@/components/ui/AnimatedText';
import { values } from '@/lib/data';

export default function WhyChooseUs() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal><span className="text-sm font-medium text-accent">Why Meridian</span></Reveal>
            <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              <AnimatedText text="Senior engineers. Radical transparency." />
            </h2>
            <Reveal delay={0.1}><p className="mt-4 text-lg text-muted-foreground">We are not a body shop. Every project is led by senior engineers who care about your outcome as much as you do.</p></Reveal>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.title} delay={i * 0.05}>
                  <div className="group h-full rounded-2xl border border-border/50 bg-card/30 p-6 transition-colors hover:border-accent/30">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-semibold">{v.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
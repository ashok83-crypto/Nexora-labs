import Reveal from '@/components/ui/Reveal';
import AnimatedText from '@/components/ui/AnimatedText';
import { workflow } from '@/lib/data';

export default function Workflow() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-dots opacity-30" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="text-center">
          <Reveal><span className="text-sm font-medium text-accent">Our process</span></Reveal>
          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            <AnimatedText text="From blueprint to launch." />
          </h2>
          <Reveal delay={0.1}><p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">A proven five-stage process that turns ambiguity into shipped software.</p></Reveal>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-5">
          {workflow.map((step, i) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.title} delay={i * 0.08}>
                <div className="group relative h-full rounded-2xl border border-border/50 bg-card/30 p-6 transition-colors hover:border-accent/30">
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent transition-transform group-hover:scale-110">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-3xl font-bold text-border">0{i + 1}</span>
                  </div>
                  <h3 className="mt-4 font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                  {i < workflow.length - 1 && (
                    <div className="absolute right-0 top-1/2 hidden h-px w-4 -translate-y-1/2 translate-x-full bg-gradient-to-r from-accent/40 to-transparent md:block" />
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
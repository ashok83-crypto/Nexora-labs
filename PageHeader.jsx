import Reveal from '@/components/ui/Reveal';
import AnimatedText from '@/components/ui/AnimatedText';

export default function PageHeader({ label, title, subtitle }) {
  return (
    <section className="relative overflow-hidden pt-32 pb-12 lg:pt-40 lg:pb-16">
      <div className="absolute inset-0 bg-grid mask-fade-b opacity-30" />
      <div className="absolute left-1/2 top-16 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-6 text-center lg:px-10">
        <Reveal><span className="text-sm font-medium text-accent">{label}</span></Reveal>
        <h1 className="mt-4 text-balance text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
          <AnimatedText text={title} />
        </h1>
        {subtitle && (
          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">{subtitle}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
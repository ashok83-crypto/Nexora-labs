import Marquee from '@/components/ui/Marquee';
import Reveal from '@/components/ui/Reveal';
import { technologies } from '@/lib/data';

export default function TechMarquee() {
  return (
    <section className="border-y border-border/40 py-14">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <p className="text-center text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Trusted by teams building with the modern stack
          </p>
        </Reveal>
        <div className="mt-8">
          <Marquee
            speed={50}
            items={technologies.map((t) => (
              <span className="text-lg font-semibold tracking-tight">{t}</span>
            ))}
          />
        </div>
      </div>
    </section>
  );
}
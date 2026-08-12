import { ArrowRight } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import MagneticButton from '@/components/ui/MagneticButton';
import { ctaImage } from '@/lib/data';

export default function CTA() {
  return (
    <section className="px-6 py-24 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border/50">
            <div className="absolute inset-0">
              <img src={ctaImage} alt="" className="h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
            </div>
            <div className="relative px-8 py-20 lg:px-16 lg:py-28">
              <h2 className="max-w-xl text-balance text-4xl font-bold tracking-tight sm:text-5xl">
                Ready to engineer <span className="gradient-text">your vision?</span>
              </h2>
              <p className="mt-4 max-w-md text-lg text-muted-foreground">Tell us what you are building. We will respond within 24 hours with a path forward.</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <MagneticButton to="/contact" variant="primary">Start a Project <ArrowRight className="h-4 w-4" /></MagneticButton>
                <MagneticButton href="mailto:hello@nexoralabs.studio" variant="secondary">Email Us</MagneticButton>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
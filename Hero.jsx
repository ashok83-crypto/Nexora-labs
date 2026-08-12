import { useRef, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Sparkles, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnimatedText from '@/components/ui/AnimatedText';
import MagneticButton from '@/components/ui/MagneticButton';
import { heroImage, stats } from '@/lib/data';

function Counter({ value, suffix = '', decimals = 0 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) { setCount(value); return; }
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        const duration = 1800;
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setCount(value * eased);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        obs.disconnect();
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [value, reduceMotion]);

  return <span ref={ref}>{count.toFixed(decimals)}{suffix}</span>;
}

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (reduceMotion) return;
    const handle = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setMouse({ x: (e.clientX - rect.left) / rect.width - 0.5, y: (e.clientY - rect.top) / rect.height - 0.5 });
    };
    const el = containerRef.current;
    el?.addEventListener('mousemove', handle);
    return () => el?.removeEventListener('mousemove', handle);
  }, [reduceMotion]);

  return (
    <section ref={containerRef} className="relative flex min-h-screen items-center overflow-hidden pt-16">
      {/* Background */}
      <div className="absolute inset-0 bg-grid mask-fade-b opacity-40" />
      <motion.div
        className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-accent/20 blur-[120px]"
        animate={reduceMotion ? undefined : { x: mouse.x * 60, y: mouse.y * 60 }}
        transition={{ type: 'spring', stiffness: 50, damping: 20 }}
      />
      <motion.div
        className="absolute -right-40 top-40 h-[600px] w-[600px] rounded-full bg-cyan-500/10 blur-[140px]"
        animate={reduceMotion ? undefined : { x: mouse.x * -80, y: mouse.y * 40 }}
        transition={{ type: 'spring', stiffness: 40, damping: 20 }}
      />
      <motion.div
        className="absolute bottom-0 left-1/2 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-violet-500/10 blur-[120px]"
        animate={reduceMotion ? undefined : { x: mouse.x * 40 }}
        transition={{ type: 'spring', stiffness: 30, damping: 20 }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
        {/* Left content */}
        <div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/40 px-4 py-1.5 backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            <span className="text-xs font-medium text-muted-foreground">World-class software, engineered end-to-end</span>
          </motion.div>

          <h1 className="mt-6 text-balance text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            <AnimatedText text="We build" delay={0.1} />{' '}
            <span className="gradient-text"><AnimatedText text="world-class" delay={0.3} /></span>{' '}
            <AnimatedText text="software." delay={0.5} />
          </h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.8 }} className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
            From idea to launch, we engineer web apps, mobile platforms, AI systems, and cloud infrastructure for startups, enterprises, and founders who refuse to compromise.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.6 }} className="mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton to="/contact" variant="primary">Start a Project <ArrowRight className="h-4 w-4" /></MagneticButton>
            <MagneticButton to="/portfolio" variant="secondary">View Our Work</MagneticButton>
          </motion.div>

          {/* Stats */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.8 }} className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-bold tracking-tight sm:text-3xl">
                  <Counter value={s.value} suffix={s.suffix} decimals={s.decimals || 0} />
                </div>
                <div className="mt-1 text-xs text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden lg:block"
          style={{ perspective: 1000 }}
        >
          <motion.div
            animate={reduceMotion ? undefined : { rotateY: mouse.x * 10, rotateX: mouse.y * -10 }}
            transition={{ type: 'spring', stiffness: 60, damping: 20 }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-accent/30 to-cyan-400/20 blur-2xl" />
            <img src={heroImage} alt="Abstract crystalline structure" className="relative w-full rounded-3xl border border-white/10" loading="eager" />
            {/* Floating cards */}
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} className="absolute -left-8 top-1/3 glass rounded-2xl p-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15"><Zap className="h-5 w-5 text-emerald-400" /></div>
                <div>
                  <div className="text-xs font-medium">Deploy</div>
                  <div className="text-xs text-muted-foreground">99.9% uptime</div>
                </div>
              </div>
            </motion.div>
            <motion.div animate={{ y: [0, 12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }} className="absolute -right-6 bottom-1/4 glass rounded-2xl p-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15"><Sparkles className="h-5 w-5 text-accent" /></div>
                <div>
                  <div className="text-xs font-medium">AI-Powered</div>
                  <div className="text-xs text-muted-foreground">Smart systems</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} className="absolute bottom-6 left-1/2 -translate-x-1/2">
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-border/60 p-1.5">
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }} className="h-1.5 w-1 rounded-full bg-muted-foreground" />
        </div>
      </motion.div>
    </section>
  );
}
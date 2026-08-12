import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function MagneticButton({ children, to, href, onClick, variant = 'primary', className = '', ...props }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const reduceMotion = useReducedMotion();

  const handleMove = (e) => {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPos({ x: (e.clientX - rect.left - rect.width / 2) * 0.25, y: (e.clientY - rect.top - rect.height / 2) * 0.25 });
  };
  const reset = () => setPos({ x: 0, y: 0 });

  const base = 'group relative inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background';
  const variants = {
    primary: 'bg-accent text-white px-7 py-3.5 hover:bg-accent/90 glow-accent',
    secondary: 'glass text-foreground px-7 py-3.5 hover:bg-white/5',
    ghost: 'text-muted-foreground hover:text-foreground px-4 py-2',
    outline: 'border border-border px-7 py-3.5 hover:border-accent/50 hover:text-accent',
  };
  const cls = `${base} ${variants[variant] || variants.primary} ${className}`;

  const inner = (
    <motion.span
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 300, damping: 20, mass: 0.5 }}
      className={cls}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' && onClick) onClick(); }}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {variant === 'primary' && (
        <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:translate-x-full transition-transform duration-700" />
        </span>
      )}
    </motion.span>
  );

  if (to) return <Link to={to} className="inline-block">{inner}</Link>;
  if (href) return <a href={href} target="_blank" rel="noreferrer" className="inline-block">{inner}</a>;
  return inner;
}
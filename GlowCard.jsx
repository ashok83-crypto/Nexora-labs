import { useRef, useState } from 'react';

export default function GlowCard({ children, className = '', glowColor = 'rgba(41,112,255,0.18)' }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });

  const handleMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`group relative overflow-hidden rounded-2xl border border-border/60 bg-card/40 transition-colors duration-300 hover:border-accent/30 ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(350px circle at ${pos.x}px ${pos.y}px, ${glowColor}, transparent 65%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
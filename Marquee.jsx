import { useReducedMotion } from 'framer-motion';

export default function Marquee({ items, speed = 40, className = '' }) {
  const reduceMotion = useReducedMotion();
  const doubled = [...items, ...items];

  return (
    <div className={`mask-fade-edges overflow-hidden ${className}`}>
      <div
        className="flex w-max gap-12"
        style={reduceMotion ? undefined : { animation: `marquee ${speed}s linear infinite` }}
      >
        {doubled.map((item, i) => (
          <div key={i} className="flex shrink-0 items-center gap-2 text-muted-foreground/60 transition-colors hover:text-foreground">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
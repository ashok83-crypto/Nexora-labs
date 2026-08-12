import { motion, useReducedMotion } from 'framer-motion';

export default function AnimatedText({ text, className = '', delay = 0, stagger = 0.05, as = 'span' }) {
  const reduceMotion = useReducedMotion();
  const MotionTag = motion[as] || motion.span;

  if (reduceMotion) {
    const Tag = as;
    return <Tag className={className}>{text}</Tag>;
  }

  const words = text.split(' ');
  return (
    <MotionTag className={className} initial="hidden" whileInView="visible" viewport={{ once: true }}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: '110%', opacity: 0 },
              visible: { y: 0, opacity: 1 },
            }}
            transition={{ duration: 0.6, delay: delay + i * stagger, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}
            {i < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
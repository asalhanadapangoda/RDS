import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../lib/useReducedMotion.js';

const DURATION_MS = 1800;
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

export default function AnimatedCounter({ value = 0, prefix = '', suffix = '', className = '' }) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();
  const target = Number(value) || 0;
  const [animatedValue, setAnimatedValue] = useState(
    typeof window === 'undefined' ? target : 0
  );

  useEffect(() => {
    if (reducedMotion || typeof IntersectionObserver === 'undefined') return undefined;
    const el = ref.current;
    if (!el) return undefined;

    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - start) / DURATION_MS, 1);
          setAnimatedValue(Math.round(target * easeOutCubic(progress)));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.3 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target, reducedMotion]);

  const shown =
    reducedMotion || typeof IntersectionObserver === 'undefined' ? target : animatedValue;

  return (
    <span ref={ref} className={`tabular-nums-engineering ${className}`}>
      {prefix}
      {Number(shown).toLocaleString('en-US')}
      {suffix}
    </span>
  );
}

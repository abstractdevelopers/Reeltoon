import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// Ink confetti that drifts down the hero. Decorative only.
const COLORS = ['#c8402f', '#2f6f6a', '#d9a441', '#1a1614'];
const SHAPES = ['circle', 'square', 'star'];

export default function Confetti({ count = 16 }) {
  const reduce = useReducedMotion();

  const bits = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: (i * 97) % 100,
        size: 7 + ((i * 13) % 9),
        color: COLORS[i % COLORS.length],
        shape: SHAPES[i % SHAPES.length],
        delay: (i % 7) * 0.9,
        duration: 9 + ((i * 5) % 7),
        drift: i % 2 ? 26 : -26,
        spin: i % 2 ? 220 : -220,
      })),
    [count]
  );

  if (reduce) return null;

  return (
    <div className="confetti" aria-hidden="true">
      {bits.map((b) => (
        <motion.span
          key={b.id}
          className={`confetti__bit confetti__bit--${b.shape}`}
          style={{
            left: `${b.left}%`,
            width: b.size,
            height: b.size,
            background: b.shape === 'star' ? 'transparent' : b.color,
            color: b.color,
          }}
          initial={{ y: '-12vh', opacity: 0 }}
          animate={{ y: '112vh', x: [0, b.drift, 0], rotate: [0, b.spin], opacity: [0, 0.85, 0.85, 0] }}
          transition={{
            duration: b.duration,
            delay: b.delay,
            repeat: Infinity,
            ease: 'linear',
            times: [0, 0.1, 0.85, 1],
          }}
        >
          {b.shape === 'star' && (
            <svg viewBox="0 0 24 24" width="100%" height="100%">
              <path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z" fill="currentColor" />
            </svg>
          )}
        </motion.span>
      ))}
    </div>
  );
}

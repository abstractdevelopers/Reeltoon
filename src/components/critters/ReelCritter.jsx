import React from 'react';
import { motion } from 'framer-motion';
import { INK, PAPER, TEAL } from './shared.jsx';

export default function ReelCritter({ reduce }) {
  return (
    <svg viewBox="0 0 160 160" className="cast__svg" role="img" aria-label="A spinning film reel">
      <motion.g
        animate={reduce ? {} : { rotate: 360 }}
        transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
        style={{ originX: '80px', originY: '76px' }}
      >
        <circle cx="80" cy="76" r="48" fill={PAPER} stroke={INK} strokeWidth="4" />
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <circle
            key={deg}
            cx={80 + 29 * Math.cos((deg * Math.PI) / 180)}
            cy={76 + 29 * Math.sin((deg * Math.PI) / 180)}
            r="9"
            fill={TEAL}
            stroke={INK}
            strokeWidth="3.4"
          />
        ))}
        <circle cx="80" cy="76" r="9" fill={INK} />
      </motion.g>
      <motion.path
        d="M80 124 q-26 20 -4 30 q20 8 4 -30"
        fill={PAPER}
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
        animate={reduce ? {} : { rotate: [-4, 4, -4] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: '80px', originY: '124px' }}
      />
    </svg>
  );
}

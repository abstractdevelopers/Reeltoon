import React from 'react';
import { motion } from 'framer-motion';
import { INK, PAPER } from './shared.jsx';

export default function EyeCritter({ reduce }) {
  return (
    <svg viewBox="0 0 160 160" className="cast__svg" role="img" aria-label="A giant blinking cartoon eye">
      <ellipse cx="80" cy="80" rx="62" ry="44" fill={PAPER} stroke={INK} strokeWidth="4" />
      <motion.g
        animate={reduce ? {} : { x: [-9, 9, -9] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <circle cx="80" cy="80" r="26" fill={INK} />
        <circle cx="90" cy="70" r="7" fill={PAPER} />
      </motion.g>
      <motion.g
        animate={reduce ? {} : { scaleY: [1, 1, 0.06, 1] }}
        transition={{ duration: 4.8, repeat: Infinity, times: [0, 0.9, 0.94, 0.98], ease: 'easeInOut' }}
        style={{ originY: '80px' }}
      >
        <path d="M18 80 C 40 34, 120 34, 142 80" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      </motion.g>
      <path d="M34 124 C 56 140, 104 140, 126 124" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M80 124 v14" stroke={INK} strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

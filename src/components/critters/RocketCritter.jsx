import React from 'react';
import { motion } from 'framer-motion';
import { INK, PAPER, RED, TEAL, MUSTARD } from './shared.jsx';

export default function RocketCritter({ reduce }) {
  return (
    <svg viewBox="0 0 160 160" className="cast__svg" role="img" aria-label="A wobbling tin-can rocket">
      <motion.g
        animate={reduce ? {} : { y: [0, -7, 0], rotate: [-3, 3, -3] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: '80px', originY: '80px' }}
      >
        <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
          <path d="M80 18 C 102 40, 108 76, 102 108 H58 C 52 76, 58 40, 80 18 Z" fill={PAPER} />
          <circle cx="80" cy="58" r="13" fill={TEAL} />
          <path d="M58 92 L38 120 L58 114 Z" fill={RED} />
          <path d="M102 92 L122 120 L102 114 Z" fill={RED} />
          <path d="M68 108 q12 26 24 0" fill={MUSTARD} />
        </g>
        <motion.path
          d="M80 134 q-8 12 0 22 q8 -10 0 -22"
          fill={MUSTARD}
          stroke={INK}
          strokeWidth="3.4"
          animate={reduce ? {} : { scaleY: [1, 1.35, 0.9, 1], opacity: [1, 0.8, 1] }}
          transition={{ duration: 0.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originY: '134px' }}
        />
        <g stroke={INK} strokeWidth="3.4" strokeLinecap="round">
          <path d="M30 34 l8 8 M130 34 l-8 8 M24 78 h10 M126 78 h10" />
        </g>
      </motion.g>
    </svg>
  );
}

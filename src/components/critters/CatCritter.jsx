import React from 'react';
import { motion } from 'framer-motion';
import { INK, PAPER, RED, Blink } from './shared.jsx';

export default function CatCritter({ reduce }) {
  return (
    <svg viewBox="0 0 160 160" className="cast__svg" role="img" aria-label="A cat wearing a bow tie">
      <ellipse cx="80" cy="148" rx="32" ry="6" fill={INK} opacity="0.16" />
      <motion.g
        animate={reduce ? {} : { rotate: [-2.5, 2.5, -2.5] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: '80px', originY: '140px' }}
      >
        <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
          <path d="M46 92 L38 48 L70 70 Z" fill={PAPER} />
          <path d="M114 92 L122 48 L90 70 Z" fill={PAPER} />
          <circle cx="80" cy="92" r="40" fill={PAPER} />
          <path d="M80 132 v10" />
          <motion.path
            d="M80 142 q-30 4 -34 -18"
            fill="none"
            animate={reduce ? {} : { d: ['M80 142 q-30 4 -34 -18', 'M80 142 q-30 -6 -34 -26', 'M80 142 q-30 4 -34 -18'] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <path d="M80 100 l-6 6 h12 z" fill={INK} />
          <path d="M80 106 q-8 10 -16 4 M80 106 q8 10 16 4" fill="none" />
          <path d="M42 92 h-16 M42 100 h-16 M118 92 h16 M118 100 h16" />
          <path d="M80 128 l-11 -7 v14 z" fill={RED} />
          <path d="M80 128 l11 -7 v14 z" fill={RED} />
        </g>
        <Blink cx={68} cy={86} r={8} reduce={reduce} />
        <Blink cx={92} cy={86} r={8} reduce={reduce} delay={0.12} />
      </motion.g>
    </svg>
  );
}

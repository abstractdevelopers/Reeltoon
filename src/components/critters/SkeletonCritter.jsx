import React from 'react';
import { motion } from 'framer-motion';
import { INK, PAPER, RED } from './shared.jsx';

export default function SkeletonCritter({ reduce }) {
  return (
    <svg viewBox="0 0 160 160" className="cast__svg" role="img" aria-label="A dancing skeleton">
      <ellipse cx="80" cy="148" rx="30" ry="6" fill={INK} opacity="0.16" />
      <motion.g
        animate={reduce ? {} : { rotate: [-7, 7, -7] }}
        transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: '80px', originY: '140px' }}
      >
        <g stroke={INK} strokeWidth="4" strokeLinecap="round" fill="none">
          <circle cx="80" cy="44" r="22" fill={PAPER} />
          <circle cx="72" cy="40" r="4.5" fill={INK} stroke="none" />
          <circle cx="88" cy="40" r="4.5" fill={INK} stroke="none" />
          <path d="M72 54 q8 7 16 0" />
          <path d="M80 66 v34" />
          <path d="M80 74 L56 62 M80 74 L104 62" />
          <path d="M80 84 L58 100 M80 84 L102 100" />
          <path d="M80 100 L66 132 M80 100 L94 132" />
          <path d="M66 132 h-9 M94 132 h9" />
        </g>
        <motion.circle
          cx="56" cy="62" r="6" fill={RED} stroke={INK} strokeWidth="2.6"
          animate={reduce ? {} : { y: [-4, 4, -4] }}
          transition={{ duration: 0.55, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.circle
          cx="104" cy="62" r="6" fill={RED} stroke={INK} strokeWidth="2.6"
          animate={reduce ? {} : { y: [4, -4, 4] }}
          transition={{ duration: 0.55, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.g>
    </svg>
  );
}

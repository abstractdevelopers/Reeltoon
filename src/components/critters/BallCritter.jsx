import React from 'react';
import { motion } from 'framer-motion';
import { INK, MUSTARD, Blink } from './shared.jsx';

export default function BallCritter({ reduce }) {
  return (
    <svg viewBox="0 0 160 160" className="cast__svg" role="img" aria-label="A bouncing ball with a face">
      <ellipse cx="80" cy="146" rx="34" ry="6" fill={INK} opacity="0.16" />
      <motion.g
        animate={reduce ? {} : { y: [0, -46, 0], scaleY: [1, 0.86, 1], scaleX: [1, 1.12, 1] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut', times: [0, 0.45, 1] }}
        style={{ originY: '140px' }}
      >
        <circle cx="80" cy="96" r="40" fill={MUSTARD} stroke={INK} strokeWidth="4" />
        <path d="M40 96 h80" stroke={INK} strokeWidth="4" />
        <path d="M80 56 v80" stroke={INK} strokeWidth="4" />
        <Blink cx={66} cy={88} r={8} reduce={reduce} />
        <Blink cx={94} cy={88} r={8} reduce={reduce} delay={0.1} />
        <path d="M68 108 q12 12 24 0" fill="none" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
      </motion.g>
    </svg>
  );
}

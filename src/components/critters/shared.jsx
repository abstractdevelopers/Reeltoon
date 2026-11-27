import React from 'react';
import { motion } from 'framer-motion';

export const INK = '#1a1614';
export const PAPER = '#f4ecd8';
export const RED = '#c8402f';
export const TEAL = '#2f6f6a';
export const MUSTARD = '#d9a441';

export function Blink({ cx, cy, r = 9, reduce, delay = 0 }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={PAPER} stroke={INK} strokeWidth="3" />
      <motion.g
        animate={reduce ? {} : { scaleY: [1, 1, 0.1, 1] }}
        transition={{ duration: 4.2, repeat: Infinity, times: [0, 0.88, 0.92, 0.96], delay, ease: 'easeInOut' }}
        style={{ originY: `${cy}px` }}
      >
        <circle cx={cx} cy={cy} r={r * 0.42} fill={INK} />
      </motion.g>
    </g>
  );
}

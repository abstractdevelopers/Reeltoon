import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// A full-bleed ink band with a walking rubber-hose critter and a
// hand-lettered line. Pure decoration, so it is aria-hidden.
const INK = '#1a1614';
const PAPER = '#f4ecd8';
const RED = '#c8402f';
const MUSTARD = '#d9a441';

function Walker({ reduce }) {
  return (
    <motion.svg
      viewBox="0 0 120 120"
      className="interlude__walker"
      aria-hidden="true"
      animate={reduce ? {} : { y: [0, -6, 0] }}
      transition={{ duration: 0.7, repeat: Infinity, ease: 'easeInOut' }}
    >
      <g stroke={INK} strokeWidth="4" strokeLinecap="round" fill="none">
        <motion.path
          d="M60 74 C 44 84, 40 96, 46 108"
          animate={reduce ? {} : { d: ['M60 74 C 44 84, 40 96, 46 108', 'M60 74 C 76 84, 80 96, 74 108', 'M60 74 C 44 84, 40 96, 46 108'] }}
          transition={{ duration: 0.7, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M60 74 C 76 84, 80 96, 74 108"
          animate={reduce ? {} : { d: ['M60 74 C 76 84, 80 96, 74 108', 'M60 74 C 44 84, 40 96, 46 108', 'M60 74 C 76 84, 80 96, 74 108'] }}
          transition={{ duration: 0.7, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M40 58 C 22 54, 14 64, 18 76"
          animate={reduce ? {} : { d: ['M40 58 C 22 54, 14 64, 18 76', 'M40 58 C 22 66, 16 78, 24 88', 'M40 58 C 22 54, 14 64, 18 76'] }}
          transition={{ duration: 0.7, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M80 58 C 98 54, 106 64, 102 76"
          animate={reduce ? {} : { d: ['M80 58 C 98 54, 106 64, 102 76', 'M80 58 C 98 66, 104 78, 96 88', 'M80 58 C 98 54, 106 64, 102 76'] }}
          transition={{ duration: 0.7, repeat: Infinity, ease: 'easeInOut' }}
        />
      </g>
      <ellipse cx="46" cy="110" rx="10" ry="6" fill={RED} stroke={INK} strokeWidth="3" />
      <ellipse cx="74" cy="110" rx="10" ry="6" fill={RED} stroke={INK} strokeWidth="3" />
      <circle cx="18" cy="78" r="7" fill={PAPER} stroke={INK} strokeWidth="3" />
      <circle cx="102" cy="78" r="7" fill={PAPER} stroke={INK} strokeWidth="3" />
      <path
        d="M60 40 C 78 40, 84 54, 82 68 C 80 80, 70 86, 60 86 C 50 86, 40 80, 38 68 C 36 54, 42 40, 60 40 Z"
        fill={MUSTARD}
        stroke={INK}
        strokeWidth="4"
      />
      <circle cx="60" cy="26" r="20" fill={PAPER} stroke={INK} strokeWidth="4" />
      <circle cx="53" cy="24" r="4" fill={INK} />
      <circle cx="67" cy="24" r="4" fill={INK} />
      <path d="M52 34 q8 7 16 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    </motion.svg>
  );
}

export default function Interlude({ line = 'Intermission', sub = 'stretch your drawing hand' }) {
  const reduce = useReducedMotion();

  return (
    <div className="interlude" aria-hidden="true">
      <motion.div
        className="interlude__inner"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="interlude__walker-wrap"
          animate={reduce ? {} : { x: ['-6%', '6%', '-6%'] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Walker reduce={reduce} />
        </motion.div>
        <p className="interlude__line">{line}</p>
        <p className="interlude__sub">{sub}</p>
        <div className="interlude__dots">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              animate={reduce ? {} : { opacity: [0.25, 1, 0.25], scale: [0.85, 1.15, 0.85] }}
              transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.22, ease: 'easeInOut' }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

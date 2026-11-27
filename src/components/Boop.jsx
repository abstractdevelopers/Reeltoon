import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

// A boopable mascot in the corner. Click it and it reacts.
const INK = '#1a1614';
const PAPER = '#f4ecd8';
const RED = '#c8402f';
const TEAL = '#2f6f6a';
const MUSTARD = '#d9a441';

const REACTIONS = ['boop!', 'honk', 'again!', 'ow', 'heh', 'boop boop'];

export default function Boop() {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);
  const [pop, setPop] = useState(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const boop = useCallback(() => {
    setCount((c) => c + 1);
    setPop({ id: Date.now(), text: REACTIONS[Math.floor(Math.random() * REACTIONS.length)] });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setPop(null), 900);
  }, []);

  return (
    <div className="boop">
      <AnimatePresence>
        {pop && (
          <motion.span
            key={pop.id}
            className="boop__pop"
            initial={{ opacity: 0, y: 6, scale: 0.7, rotate: -6 }}
            animate={{ opacity: 1, y: -14, scale: 1, rotate: -3 }}
            exit={{ opacity: 0, y: -30, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
          >
            {pop.text}
          </motion.span>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        className="boop__btn"
        onClick={boop}
        aria-label={`Boop the mascot. Booped ${count} ${count === 1 ? 'time' : 'times'}.`}
        whileHover={{ scale: 1.08, rotate: -4 }}
        whileTap={{ scale: 0.86, rotate: 6 }}
        animate={reduce ? {} : { y: [0, -5, 0] }}
        transition={{ y: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' } }}
      >
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill={MUSTARD} stroke={INK} strokeWidth="4" />
          <circle cx="40" cy="40" r="22" fill={PAPER} stroke={INK} strokeWidth="3" />
          <motion.g
            animate={reduce ? {} : { scaleY: [1, 1, 0.1, 1] }}
            transition={{ duration: 3.6, repeat: Infinity, times: [0, 0.9, 0.94, 0.98], ease: 'easeInOut' }}
            style={{ originY: '38px' }}
          >
            <circle cx="33" cy="38" r="4.6" fill={INK} />
            <circle cx="47" cy="38" r="4.6" fill={INK} />
          </motion.g>
          <path d="M33 48 q7 7 14 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <path d="M40 6 v6 M40 68 v6 M6 40 h6 M68 40 h6" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
          <circle cx="40" cy="40" r="34" fill="none" stroke={RED} strokeWidth="0" />
        </svg>
      </motion.button>
      <span className="boop__count" aria-hidden="true">
        {count > 0 ? `${count} boop${count === 1 ? '' : 's'}` : 'boop me'}
      </span>
    </div>
  );
}

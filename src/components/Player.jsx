import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import ProjectArt from './ProjectArt.jsx';

const spring = { type: 'spring', stiffness: 320, damping: 30 };

function Leader({ playing }) {
  const reduce = useReducedMotion();
  return (
    <div className="leader" aria-hidden="true">
      <motion.div
        className="leader__sweep"
        animate={playing && !reduce ? { rotate: 360 } : {}}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
      >
        <svg viewBox="0 0 200 200" width="100%" height="100%">
          <circle cx="100" cy="100" r="96" fill="none" stroke="#f4ecd8" strokeWidth="3" opacity="0.5" />
          <path d="M100 100 L100 4 A96 96 0 0 1 196 100 Z" fill="#f4ecd8" opacity="0.16" />
          <circle cx="100" cy="100" r="62" fill="none" stroke="#f4ecd8" strokeWidth="2" opacity="0.4" />
          <path d="M100 38 v124 M38 100 h124" stroke="#f4ecd8" strokeWidth="2" opacity="0.35" />
        </svg>
      </motion.div>
      <span className="leader__num">3</span>
    </div>
  );
}

export default function Player({ show, note, onClose }) {
  const [playing, setPlaying] = useState(true);
  const [pos, setPos] = useState(show?.progress ? show.progress * 100 : 4);
  const closeRef = useRef(null);
  const panelRef = useRef(null);
  const returnRef = useRef(null);
  const reduce = useReducedMotion();

  const close = useCallback(() => {
    onClose();
    const el = returnRef.current;
    if (el && document.contains(el)) el.focus();
  }, [onClose]);

  useEffect(() => {
    if (!show) return undefined;
    returnRef.current = document.activeElement;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (closeRef.current) closeRef.current.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== 'Tab' || !panelRef.current) return;
      const f = panelRef.current.querySelectorAll('button, [href], input, [tabindex]:not([tabindex="-1"])');
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [show, close]);

  useEffect(() => {
    if (!show || !playing || reduce) return undefined;
    const t = setInterval(() => setPos((p) => (p >= 100 ? 0 : p + 0.5)), 120);
    return () => clearInterval(t);
  }, [show, playing, reduce]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <motion.div
            className="modal__panel player"
            role="dialog"
            aria-modal="true"
            aria-labelledby="player-title"
            ref={panelRef}
            initial={{ opacity: 0, scale: 0.9, y: 24, rotate: -1 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={spring}
          >
            <button type="button" className="modal__close" onClick={close} ref={closeRef} aria-label="Close player">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
              </svg>
            </button>

            <div className="player__screen">
              <Leader playing={playing} />
              <div className="player__art" aria-hidden="true">
                <ProjectArt art={show.art} tone={show.tone} title={show.title} />
              </div>
              <motion.button
                type="button"
                className="player__bigplay"
                onClick={() => setPlaying((p) => !p)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                transition={spring}
                aria-label={playing ? 'Pause' : 'Play'}
              >
                {playing ? (
                  <svg viewBox="0 0 24 24" width="26" height="26">
                    <path d="M7 4h4v16H7zM13 4h4v16h-4z" fill="currentColor" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" width="26" height="26">
                    <path d="M7 4l13 8-13 8z" fill="currentColor" />
                  </svg>
                )}
              </motion.button>
            </div>

            <div className="player__bar" aria-hidden="true">
              <div className="player__track">
                <motion.div className="player__fill" animate={{ width: `${pos}%` }} transition={{ ease: 'linear', duration: 0.12 }} />
              </div>
              <span className="player__time">
                {String(Math.floor(pos * 0.24)).padStart(2, '0')}:{String(Math.floor((pos * 14.4) % 60)).padStart(2, '0')} / 24:00
              </span>
            </div>

            <p className="modal__kicker">Now playing</p>
            <h3 className="modal__title" id="player-title">
              {show.title}
            </h3>
            <p className="modal__body">
              {show.tag} · {show.episodes} episodes · {note}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

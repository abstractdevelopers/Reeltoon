import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import ProjectArt from './ProjectArt.jsx';
import Confetti from './Confetti.jsx';

const spring = { type: 'spring', stiffness: 260, damping: 18 };

export default function Hero({ featured, player, onPlay, inList, onToggleList }) {
  const reduce = useReducedMotion();

  return (
    <header className="hero hero--billboard" id="top">
      <Confetti count={12} />

      <div className="hero__inner">
        <motion.div className="hero__copy" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={spring}>
          <motion.p className="kicker" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: 0.05 }}>
            {featured.kicker}
          </motion.p>

          <h1 className="hero__title">
            <motion.span className="hero__line" initial={{ opacity: 0, y: 40, rotate: -2.5 }} animate={{ opacity: 1, y: 0, rotate: 1.2 }} transition={{ ...spring, delay: 0.12 }}>
              {featured.title}
            </motion.span>
          </h1>

          <motion.ul className="hero__meta-row" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.28 }}>
            {featured.meta.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </motion.ul>

          <motion.p className="hero__sub" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: 0.34 }}>
            {featured.blurb}
          </motion.p>

          <motion.div className="hero__ctas" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: 0.44 }}>
            <motion.button
              type="button"
              className="btn btn--ink"
              onClick={onPlay}
              whileHover={{ scale: 1.04, rotate: -1.5 }}
              whileTap={{ scale: 0.96 }}
              transition={spring}
            >
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path d="M7 4l13 8-13 8z" fill="currentColor" />
              </svg>
              {featured.progress > 0 ? `${player.resumeLabel} · ${featured.episode.split(' · ')[0]}` : player.playLabel}
            </motion.button>
            <motion.button
              type="button"
              className={`btn ${inList ? 'btn--paper' : 'btn--ghost'}`}
              onClick={onToggleList}
              whileHover={{ scale: 1.04, rotate: 1.5 }}
              whileTap={{ scale: 0.96 }}
              transition={spring}
            >
              {inList ? player.inListLabel : `+ ${player.listLabel}`}
            </motion.button>
          </motion.div>

          {featured.progress > 0 && (
            <div className="hero__resume">
              <div className="hero__progress" aria-hidden="true">
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: `${featured.progress * 100}%` }}
                  transition={{ duration: reduce ? 0 : 1.2, delay: 0.6 }}
                />
              </div>
              <p className="hero__progress-label">
                {Math.round(featured.progress * 100)}% watched · {featured.episode}
              </p>
            </div>
          )}
        </motion.div>

        <motion.div
          className="hero__poster"
          initial={{ opacity: 0, y: 30, rotate: 6 }}
          animate={{ opacity: 1, y: 0, rotate: 2.5 }}
          transition={{ ...spring, delay: 0.3 }}
          whileHover={{ rotate: 0, scale: 1.03, transition: spring }}
        >
          <div className="hero__poster-inner">
            <p className="hero__poster-kicker">Featured today</p>
            <div className="hero__poster-art">
              <ProjectArt art={featured.art} tone={featured.tone} title={featured.title} />
            </div>
            <p className="hero__poster-foot">Toon Reel original · 24 fps</p>
          </div>
        </motion.div>
      </div>
    </header>
  );
}

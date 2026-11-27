import React from 'react';
import { motion } from 'framer-motion';
import ProjectArt from './ProjectArt.jsx';

const spring = { type: 'spring', stiffness: 240, damping: 20 };

export default function ContinueWatching({ shows, onSelect }) {
  if (!shows.length) return null;

  return (
    <section className="row cw" id="continue" aria-label="Continue watching">
      <div className="row__head">
        <motion.h2 className="row__title" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.6 }} transition={spring}>
          Continue watching
        </motion.h2>
      </div>
      <ul className="row__track">
        {shows.map((s, i) => (
          <motion.li
            key={s.id}
            className="tile tile--cw"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ ...spring, delay: i * 0.05 }}
            whileHover={{ y: -8, scale: 1.03, transition: spring }}
          >
            <button type="button" className="tile__btn" onClick={() => onSelect(s)} aria-label={`Resume ${s.title}`}>
              <span className="tile__art">
                <ProjectArt art={s.art} tone={s.tone} title={s.title} />
                <span className="tile__play" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22">
                    <path d="M7 4l13 8-13 8z" fill="currentColor" />
                  </svg>
                </span>
              </span>
              <span className="tile__body">
                <span className="tile__title">{s.title}</span>
                <span className="tile__meta">{Math.round(s.progress * 100)}% watched</span>
                <span className="tile__progress" aria-hidden="true">
                  <span style={{ width: `${s.progress * 100}%` }} />
                </span>
              </span>
            </button>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

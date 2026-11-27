import React, { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import ProjectArt from './ProjectArt.jsx';

const spring = { type: 'spring', stiffness: 240, damping: 20 };

export default function Row({ title, shows, onSelect, id }) {
  const reduce = useReducedMotion();
  const trackRef = useRef(null);

  const nudge = (dir) => {
    const el = trackRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' });
  };

  if (!shows.length) return null;

  return (
    <section className="row" id={id} aria-label={title}>
      <div className="row__head">
        <motion.h2 className="row__title" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.6 }} transition={spring}>
          {title}
        </motion.h2>
        <div className="row__arrows">
          <button type="button" onClick={() => nudge(-1)} aria-label={`Scroll ${title} left`}>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button type="button" onClick={() => nudge(1)} aria-label={`Scroll ${title} right`}>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path d="M9 4l8 8-8 8" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <ul className="row__track" ref={trackRef}>
        {shows.map((s, i) => (
          <motion.li
            key={s.id}
            className="tile"
            initial={{ opacity: 0, y: 30, rotate: i % 2 ? 1.6 : -1.6 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ ...spring, delay: (i % 4) * 0.05 }}
            whileHover={{ y: -8, scale: 1.04, transition: spring }}
          >
            <button type="button" className="tile__btn" onClick={() => onSelect(s)} aria-label={`Play ${s.title}`}>
              <span className="tile__art">
                <ProjectArt art={s.art} tone={s.tone} title={s.title} />
                {s.badge && <span className="tile__badge">{s.badge}</span>}
                <span className="tile__play" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22">
                    <path d="M7 4l13 8-13 8z" fill="currentColor" />
                  </svg>
                </span>
              </span>
              <span className="tile__body">
                <span className="tile__title">{s.title}</span>
                <span className="tile__meta">
                  {s.tag} · {s.episodes} eps
                </span>
                <span className="tile__rating" aria-label={`Rated ${s.rating}`}>
                  {s.rating}
                </span>
                {s.progress > 0 && (
                  <span className="tile__progress" aria-hidden="true">
                    <span style={{ width: `${s.progress * 100}%` }} />
                  </span>
                )}
              </span>
            </button>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

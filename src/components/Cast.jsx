import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const spring = { type: 'spring', stiffness: 240, damping: 20 };

export default function Cast({ cast }) {
  const reduce = useReducedMotion();

  return (
    <section className="cast" id="cast" aria-labelledby="cast-title">
      <div className="section-head">
        <motion.h2
          id="cast-title"
          className="section-title"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={spring}
        >
          The Characters
        </motion.h2>
        <motion.p
          className="section-note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Six regulars who turn up in everything on Toon Reel. Hover one — they all have opinions.
        </motion.p>
      </div>
      <CastGrid cast={cast} reduce={reduce} />
    </section>
  );
}

function CastGrid({ cast, reduce }) {
  return (
    <ul className="cast__grid">
      {cast.map(({ id, name, note }, i) => (
        <motion.li
          key={id}
          className={`cast__card cast__card--${['mustard', 'paper', 'red', 'teal', 'paper', 'mustard'][i % 6]}`}
          initial={{ opacity: 0, y: 40, rotate: i % 2 ? 2 : -2 }}
          whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 0.8 : -0.8 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ ...spring, delay: (i % 3) * 0.06 }}
          whileHover={{ y: -10, rotate: 0, scale: 1.03, transition: spring }}
        >
          <div className="cast__frame">
            <CastArt id={id} reduce={reduce} />
          </div>
          <p className="cast__name">{name}</p>
          <p className="cast__note">{note}</p>
        </motion.li>
      ))}
    </ul>
  );
}

import {
  BallCritter,
  SkeletonCritter,
  CatCritter,
  RocketCritter,
  ReelCritter,
  EyeCritter,
} from './CastArt.jsx';

const ART = {
  ball: BallCritter,
  skeleton: SkeletonCritter,
  cat: CatCritter,
  rocket: RocketCritter,
  reel: ReelCritter,
  eye: EyeCritter,
};

function CastArt({ id, reduce }) {
  const Art = ART[id] || BallCritter;
  return <Art reduce={reduce} />;
}

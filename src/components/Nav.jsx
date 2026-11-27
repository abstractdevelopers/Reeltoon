import React from 'react';
import { motion } from 'framer-motion';

const spring = { type: 'spring', stiffness: 260, damping: 20 };

export default function Nav({ brand, nav, query, onQuery, listCount }) {
  return (
    <motion.nav
      className="nav"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={spring}
      aria-label="Main navigation"
    >
      <a className="nav__logo" href="#top">
        <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#c8402f" stroke="#1a1614" strokeWidth="2.6" />
          <circle cx="16" cy="16" r="3" fill="#f4ecd8" />
          {[0, 72, 144, 216, 288].map((deg) => (
            <circle
              key={deg}
              cx={16 + 8 * Math.cos((deg * Math.PI) / 180)}
              cy={16 + 8 * Math.sin((deg * Math.PI) / 180)}
              r="2.6"
              fill="#f4ecd8"
            />
          ))}
        </svg>
        <span>
          Toon<em>Reel</em>
        </span>
      </a>

      <ul className="nav__links">
        {nav.links.map((l) => (
          <li key={l.label}>
            <a href={l.href}>{l.label}</a>
          </li>
        ))}
      </ul>

      <div className="nav__right">
        <label className="nav__search">
          <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.4" />
            <path d="M15.5 15.5L21 21" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder={nav.searchPlaceholder}
            aria-label="Search cartoons"
          />
        </label>
        <a className="nav__list" href="#mylist">
          My List
          <span className="nav__count">{listCount}</span>
        </a>
        <span className="nav__avatar" aria-hidden="true">
          <svg viewBox="0 0 40 40" width="34" height="34">
            <circle cx="20" cy="20" r="18" fill="#d9a441" stroke="#1a1614" strokeWidth="2.6" />
            <circle cx="14" cy="17" r="2.6" fill="#1a1614" />
            <circle cx="26" cy="17" r="2.6" fill="#1a1614" />
            <path d="M13 25 q7 6 14 0" fill="none" stroke="#1a1614" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </span>
      </div>
    </motion.nav>
  );
}

import React from 'react';
import { motion } from 'framer-motion';

export default function Footer({ footer, name }) {
  // name = brand wordmark shown as a big faded signature
  return (
    <footer className="footer">
      <motion.div
        className="footer__inner"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
      >
        <a className="footer__top" href="#top">
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <path d="M12 20V4M4 12l8-8 8 8" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back to the top
        </a>
        <p className="footer__line">{footer.line}</p>
        <p className="footer__sub">{footer.sub}</p>
        <p className="footer__sig" aria-hidden="true">
          {name}
        </p>
      </motion.div>
    </footer>
  );
}

import React from 'react';

// Fixed, non-interactive paper grain + halftone dots.
// Pure inline SVG (feTurbulence) — no external image requests.
export default function Grain() {
  return (
    <div className="grain" aria-hidden="true">
      <svg className="grain__svg" xmlns="http://www.w3.org/2000/svg">
        <filter id="paperGrain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#paperGrain)" />
      </svg>
    </div>
  );
}

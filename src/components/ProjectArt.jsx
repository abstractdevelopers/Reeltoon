import React from 'react';

// Every project illustration is inline SVG — zero external images.
// `art` picks the drawing, `tone` picks the palette.
const TONES = {
  red: { bg: '#c8402f', ink: '#1a1614', paper: '#f4ecd8', pop: '#d9a441' },
  teal: { bg: '#2f6f6a', ink: '#1a1614', paper: '#f4ecd8', pop: '#c8402f' },
  mustard: { bg: '#d9a441', ink: '#1a1614', paper: '#f4ecd8', pop: '#2f6f6a' },
  ink: { bg: '#1a1614', ink: '#f4ecd8', paper: '#1a1614', pop: '#c8402f' },
};

function Eye({ c }) {
  return (
    <g>
      <ellipse cx="100" cy="78" rx="58" ry="40" fill={c.paper} stroke={c.ink} strokeWidth="4" />
      <circle cx="100" cy="78" r="24" fill={c.ink} />
      <circle cx="110" cy="68" r="7" fill={c.paper} />
      <path d="M42 78 C 60 40, 140 40, 158 78" fill="none" stroke={c.ink} strokeWidth="4" strokeLinecap="round" />
      <path d="M56 118 C 76 132, 124 132, 144 118" fill="none" stroke={c.ink} strokeWidth="4" strokeLinecap="round" />
      <path d="M100 118 v14" stroke={c.ink} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

function Skeleton({ c }) {
  return (
    <g stroke={c.ink} strokeWidth="4" strokeLinecap="round" fill="none">
      <circle cx="100" cy="52" r="22" fill={c.paper} />
      <circle cx="92" cy="48" r="4.5" fill={c.ink} stroke="none" />
      <circle cx="108" cy="48" r="4.5" fill={c.ink} stroke="none" />
      <path d="M92 62 q8 7 16 0" />
      <path d="M100 74 v34" />
      <path d="M100 82 L74 96 M100 82 L126 96" />
      <path d="M100 92 L78 112 M100 92 L122 112" />
      <path d="M100 108 L84 138 M100 108 L116 138" />
      <path d="M84 138 h-8 M116 138 h8" />
      <path d="M74 96 l-6 10 M126 96 l6 10" />
    </g>
  );
}

function Ball({ c }) {
  return (
    <g>
      <circle cx="100" cy="86" r="34" fill={c.paper} stroke={c.ink} strokeWidth="4" />
      <path d="M66 86 h68" stroke={c.ink} strokeWidth="4" />
      <path d="M100 52 v68" stroke={c.ink} strokeWidth="4" />
      <path d="M76 62 q24 -14 48 0" fill="none" stroke={c.ink} strokeWidth="4" />
      <path d="M76 110 q24 14 48 0" fill="none" stroke={c.ink} strokeWidth="4" />
      <path d="M40 138 q60 -22 120 0" fill="none" stroke={c.ink} strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />
      <path d="M100 20 v10 M100 142 v10" stroke={c.ink} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

function Reel({ c }) {
  return (
    <g>
      <circle cx="100" cy="82" r="46" fill={c.paper} stroke={c.ink} strokeWidth="4" />
      <circle cx="100" cy="82" r="9" fill={c.ink} />
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <circle
          key={deg}
          cx={100 + 28 * Math.cos((deg * Math.PI) / 180)}
          cy={82 + 28 * Math.sin((deg * Math.PI) / 180)}
          r="9"
          fill={c.bg}
          stroke={c.ink}
          strokeWidth="3.4"
        />
      ))}
      <path d="M100 128 q-30 22 -6 34 q22 10 6 -34" fill={c.paper} stroke={c.ink} strokeWidth="4" strokeLinejoin="round" />
    </g>
  );
}

function Cat({ c }) {
  return (
    <g stroke={c.ink} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      <path d="M62 96 L54 52 L84 74 Z" fill={c.paper} />
      <path d="M138 96 L146 52 L116 74 Z" fill={c.paper} />
      <circle cx="100" cy="96" r="42" fill={c.paper} />
      <circle cx="86" cy="90" r="5" fill={c.ink} stroke="none" />
      <circle cx="114" cy="90" r="5" fill={c.ink} stroke="none" />
      <path d="M100 102 l-6 6 h12 z" fill={c.ink} />
      <path d="M100 108 q-8 10 -16 4 M100 108 q8 10 16 4" fill="none" />
      <path d="M58 96 h-18 M58 104 h-18 M142 96 h18 M142 104 h18" />
      <path d="M100 138 v10" />
      <path d="M100 148 q-26 6 -30 -14" fill="none" />
    </g>
  );
}

function Rocket({ c }) {
  return (
    <g stroke={c.ink} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      <path d="M100 26 C 122 48, 128 84, 122 116 H78 C 72 84, 78 48, 100 26 Z" fill={c.paper} />
      <circle cx="100" cy="66" r="13" fill={c.bg} />
      <path d="M78 100 L58 128 L78 122 Z" fill={c.pop} />
      <path d="M122 100 L142 128 L122 122 Z" fill={c.pop} />
      <path d="M88 116 q12 26 24 0" fill={c.pop} />
      <path d="M100 142 q-8 12 0 22 q8 -10 0 -22" fill={c.pop} />
      <path d="M40 40 l8 8 M160 40 l-8 8 M34 84 h10 M156 84 h10" />
    </g>
  );
}

const ART = { eye: Eye, skeleton: Skeleton, ball: Ball, reel: Reel, cat: Cat, rocket: Rocket };

export default function ProjectArt({ art, tone = 'red', title }) {
  const c = TONES[tone] || TONES.red;
  const Drawing = ART[art] || Eye;

  return (
    <svg
      className="art"
      viewBox="0 0 200 160"
      role="img"
      aria-label={`${title} — hand-drawn illustration`}
      preserveAspectRatio="xMidYMid meet"
    >
      <rect width="200" height="160" fill={c.bg} />
      <g opacity="0.22">
        {Array.from({ length: 7 }).map((_, r) =>
          Array.from({ length: 9 }).map((__, k) => (
            <circle key={`${r}-${k}`} cx={12 + k * 22} cy={12 + r * 22} r="2.4" fill={c.ink} />
          ))
        )}
      </g>
      <Drawing c={c} />
    </svg>
  );
}

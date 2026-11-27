// PLACEHOLDER CONTENT — Toon Reel, a cartoon streaming platform demo.
// Everything the app says lives in this one object.

export const content = {
  brand: 'Toon Reel',
  tagline: 'Hand-inked cartoons, streaming 24 frames at a time.',

  nav: {
    links: [
      { label: 'Home', href: '#top' },
      { label: 'Shows', href: '#shows' },
      { label: 'Characters', href: '#cast' },
      { label: 'My List', href: '#mylist' },
    ],
    searchPlaceholder: 'Search cartoons…',
  },

  featured: {
    id: 'pie-cut',
    kicker: 'New episode · Season 3',
    title: 'The Pie-Cut Kid',
    meta: ['1932-style', 'TV-G', '3 Seasons', 'Hand-inked'],
    blurb:
      'A nine-minute chase through a bakery that is also a metaphor. Rubber-hose limbs, pie-cut eyes, and one very determined rolling pin.',
    art: 'eye',
    tone: 'red',
    progress: 0.35,
    episode: 'S3 E4 · The Rolling Pin Incident',
  },

  marquee: [
    'NOW STREAMING',
    '24 FPS',
    'RUBBER HOSE',
    'PIE-CUT EYES',
    'INK & CEL',
    'SQUASH & STRETCH',
    'NO COMPUTERS HARMED',
  ],

  // progress = 0..1 for Continue Watching
  shows: [
    { id: 'pie-cut', title: 'The Pie-Cut Kid', tag: 'Chase comedy', episodes: 18, art: 'eye', tone: 'red', progress: 0.35, badge: 'New episode', rating: 'TV-G' },
    { id: 'skeleton', title: 'Bone Jamboree', tag: 'Musical', episodes: 12, art: 'skeleton', tone: 'teal', progress: 0.72, badge: '', rating: 'TV-Y7' },
    { id: 'cat', title: 'Whiskers, Esq.', tag: 'Courtroom sitcom', episodes: 24, art: 'cat', tone: 'red', progress: 0.1, badge: 'Top 10', rating: 'TV-PG' },
    { id: 'rocket', title: 'Moonward, Eventually', tag: 'Adventure', episodes: 9, art: 'rocket', tone: 'teal', progress: 0, badge: '', rating: 'TV-Y7' },
    { id: 'ball', title: 'Ball, Bouncing', tag: 'Absurdist short', episodes: 30, art: 'ball', tone: 'mustard', progress: 0, badge: '', rating: 'TV-Y' },
    { id: 'reel', title: 'Reel of Reels', tag: 'Anthology', episodes: 6, art: 'reel', tone: 'ink', progress: 0.55, badge: 'Award winner', rating: 'TV-G' },
    { id: 'eye2', title: 'The Watchful Eye', tag: 'Mystery', episodes: 10, art: 'eye', tone: 'ink', progress: 0, badge: '', rating: 'TV-14' },
    { id: 'cat2', title: 'Whiskers: Nightschool', tag: 'Spin-off', episodes: 8, art: 'cat', tone: 'mustard', progress: 0, badge: 'New', rating: 'TV-PG' },
  ],

  rows: [
    { title: 'Trending in Ink', ids: ['cat', 'pie-cut', 'skeleton', 'reel', 'rocket', 'ball'] },
    { title: 'New This Week', ids: ['cat2', 'eye2', 'pie-cut', 'rocket'] },
    { title: 'Rubber-Hose Classics', ids: ['ball', 'reel', 'skeleton', 'eye', 'cat'] },
  ],

  cast: [
    { id: 'ball', name: 'Bouncer', note: 'Squash & stretch legend' },
    { id: 'skeleton', name: 'Bones', note: 'Dances, never rests' },
    { id: 'cat', name: 'Whiskers, Esq.', note: 'Never lost a case or a nap' },
    { id: 'rocket', name: 'Tin Can', note: 'Bound for the moon, eventually' },
    { id: 'reel', name: 'The Reel', note: 'Unspools politely' },
    { id: 'eye', name: 'Pie-Cut', note: 'Watches you back' },
  ],

  interlude: { line: 'Intermission', sub: 'grab popcorn, the reel keeps turning' },

  player: {
    resumeLabel: 'Resume',
    playLabel: 'Play',
    listLabel: 'My List',
    inListLabel: 'In My List ✓',
    modalNote: 'Demo player — the cartoon is still at the lab. Enjoy the countdown leader.',
  },

  footer: {
    line: '© 2026 Toon Reel — demo platform, all cartoons hand-drawn',
    sub: 'Built with React. Inked by hand. Caffeinated throughout.',
  },
};

export default content;

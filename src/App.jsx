import React, { useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { content } from './content.js';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import Row from './components/Row.jsx';
import ContinueWatching from './components/ContinueWatching.jsx';
import Player from './components/Player.jsx';
import Cast from './components/Cast.jsx';
import Interlude from './components/Interlude.jsx';
import Footer from './components/Footer.jsx';
import Grain from './components/Grain.jsx';
import Boop from './components/Boop.jsx';

export default function App() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const [myList, setMyList] = useState(() => new Set(['skeleton']));

  const byId = useMemo(() => Object.fromEntries(content.shows.map((s) => [s.id, s])), []);
  const pick = (ids) => ids.map((id) => byId[id]).filter(Boolean);

  const continueWatching = content.shows.filter((s) => s.progress > 0);
  const myListShows = [...myList].map((id) => byId[id]).filter(Boolean);

  const q = query.trim().toLowerCase();
  const results = q
    ? content.shows.filter((s) => `${s.title} ${s.tag}`.toLowerCase().includes(q))
    : [];

  const toggleList = (id) =>
    setMyList((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#shows">
        Skip to the shows
      </a>
      <Grain />
      <Nav brand={content.brand} nav={content.nav} query={query} onQuery={setQuery} listCount={myList.size} />

      <main className="page page--app">
        <Hero
          featured={content.featured}
          player={content.player}
          onPlay={() => setSelected(byId[content.featured.id])}
          inList={myList.has(content.featured.id)}
          onToggleList={() => toggleList(content.featured.id)}
        />
        <Marquee items={content.marquee} />

        {q ? (
          <Row title={`Results for “${query.trim()}”`} shows={results} onSelect={setSelected} id="shows" />
        ) : (
          <>
            <ContinueWatching shows={continueWatching} onSelect={setSelected} />
            {content.rows.map((r) => (
              <Row key={r.title} title={r.title} shows={pick(r.ids)} onSelect={setSelected} id={r.title === 'Trending in Ink' ? 'shows' : undefined} />
            ))}
            <section className="row" id="mylist" aria-label="My List">
              <div className="row__head">
                <h2 className="row__title">My List</h2>
              </div>
              {myListShows.length ? (
                <ul className="row__track">
                  {myListShows.map((s) => (
                    <li key={s.id} className="tile">
                      <button type="button" className="tile__btn" onClick={() => setSelected(s)} aria-label={`Play ${s.title}`}>
                        <span className="tile__art">
                          <ProjectArtInline art={s.art} tone={s.tone} title={s.title} />
                        </span>
                        <span className="tile__body">
                          <span className="tile__title">{s.title}</span>
                          <span className="tile__meta">{s.tag}</span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="row__empty">Nothing saved yet — tap “+ My List” on anything that looks fun.</p>
              )}
            </section>
          </>
        )}

        <Interlude line={content.interlude.line} sub={content.interlude.sub} />
        <Cast cast={content.cast} />
      </main>

      <Footer footer={content.footer} name={content.brand} />
      <Boop />
      <Player show={selected} note={content.player.modalNote} onClose={() => setSelected(null)} />
    </MotionConfig>
  );
}

// tiny inline wrapper so My List tiles don't need a new import chain
import ProjectArt from './components/ProjectArt.jsx';
function ProjectArtInline(props) {
  return <ProjectArt {...props} />;
}

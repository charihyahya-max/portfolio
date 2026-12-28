import { useState } from 'react';
import Section from './Section.jsx';
import Lightbox from './Lightbox.jsx';
import { certificates } from '../data/certificates.js';

export function formatDate({ date, end }, lang) {
  const fmt = new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  return end ? fmt.formatRange(new Date(date), new Date(end)) : fmt.format(new Date(date));
}

export default function Certifications({ t, lang }) {
  const c = t.certs;
  const [filter, setFilter] = useState('all');
  const [index, setIndex] = useState(null);
  const list = certificates.filter((x) => filter === 'all' || x.group === filter);

  return (
    <Section id="certs" {...c}>
      <div className="filters">
        {['all', 'ai', 'security', 'other'].map((g) => (
          <button key={g} aria-pressed={filter === g} onClick={() => setFilter(g)}>
            {c[g]} ({g === 'all' ? certificates.length : certificates.filter((x) => x.group === g).length})
          </button>
        ))}
      </div>
      <ul className="certs">
        {list.map((x, i) => (
          <li key={x.id} className="card cert">
            <span className="badge">{c.types[x.type]}</span>
            <button className="thumb" onClick={() => setIndex(i)} aria-label={`${c.view}: ${x.title}`}>
              <img src={`./certificates/thumbs/${x.id}.webp`} alt="" loading="lazy" />
            </button>
            <div>
              <p className="org">{x.org}</p>
              <h3>{x.title}</h3>
              <p className="date">{formatDate(x, lang)}</p>
            </div>
          </li>
        ))}
      </ul>
      {index !== null && <Lightbox items={list} index={index} setIndex={setIndex} t={c} lang={lang} />}
    </Section>
  );
}

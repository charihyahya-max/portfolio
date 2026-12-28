import { projects } from '../data/projects.js';
import { certificates } from '../data/certificates.js';

import Typing from './Typing.jsx';

const orbit = ['React.js', 'Node.js', 'Python', 'Laravel'];

export default function Hero({ t }) {
  const h = t.hero;
  const stats = [[h.second, h.stats.year], [projects.length, h.stats.projects], [certificates.length, h.stats.certs]];
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <p className="kicker"><Typing key={h.roles[0]} words={h.roles} /></p>
          <h1>Yahya <em>Charih</em></h1>
          <p className="lead">{h.lead}</p>
          <p className="available">{h.badge}</p>
          <div className="actions">
            <a className="btn primary" href="#projects">{h.projects}</a>
            <a className="btn" href="#contact">{h.contact}</a>
          </div>
          <dl className="stats">
            {stats.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </div>
        <div className="orbit">
          <div className="disc">
            {__HAS_PHOTO__ ? <img src="./images/profile.jpg" alt="Yahya Charih" /> : <span aria-hidden="true">YC</span>}
          </div>
          <ul>{orbit.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      </div>
      <a className="scroll container" href="#projects">{h.scroll}</a>
    </section>
  );
}

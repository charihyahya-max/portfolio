import { Heading } from './Section.jsx';
import { profile } from '../data/profile.js';

export default function About({ t }) {
  const a = t.about;
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container about">
        <aside>
          <div className="portrait">
            {__HAS_PHOTO__ ? <img src="./images/profile.jpg" alt={profile.name} /> : <span aria-hidden="true">YC</span>}
          </div>
          <ul className="socials">
            <li><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></li>
            <li><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          </ul>
        </aside>
        <div>
          <Heading id="about" eyebrow={a.eyebrow} title={a.hello} accent={profile.name} />
          <p className="about-lead">{a.lead}</p>
          <p className="muted">{a.body}</p>
          <dl className="facts">
            {a.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            <div><dt>{a.availability}</dt><dd className="open">{a.open}</dd></div>
          </dl>
          {__HAS_CV__ && <a className="btn primary" href="./cv/CV_Yahya_Charih.pdf" download>{a.cv}</a>}
        </div>
      </div>
    </section>
  );
}

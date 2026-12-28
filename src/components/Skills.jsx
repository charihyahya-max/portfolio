import Section from './Section.jsx';
import { skills } from '../data/profile.js';
import Marquee from './Marquee.jsx';
import TechIcon from './TechIcon.jsx';

const all = skills.flatMap((x) => x.items);

export default function Skills({ t }) {
  const s = t.skills;
  const group = (id) => (
    <div key={id} className="group">
      <h3>{s[id]}</h3>
      <ul className="pills">{skills.find((x) => x.id === id).items.map((i) => <li key={i}><TechIcon name={i} />{i}</li>)}</ul>
    </div>
  );
  return (
    <Section id="skills" {...s}>
      <div className="marquees">
        <Marquee items={all.filter((_, i) => i % 2 === 0)} />
        <Marquee items={all.filter((_, i) => i % 2 === 1)} reverse />
      </div>
      <div className="skills">
        <div>{['frontend', 'backend', 'database'].map(group)}</div>
        <div>
          {['ai', 'tools'].map(group)}
          <div className="group">
            <h3>{s.soft}</h3>
            <ul className="soft">
              {s.softList.map(([name, text]) => <li key={name} className="card"><strong>{name}</strong><span>{text}</span></li>)}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

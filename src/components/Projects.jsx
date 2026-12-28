import Section from './Section.jsx';
import { projects } from '../data/projects.js';

export default function Projects({ t, lang }) {
  const p = t.projects;
  return (
    <Section id="projects" {...p}>
      <div className="projects">
        {projects.map((x, i) => (
          <article key={x.id} className="card project">
            <div className="cover">
              {x.image && <img src={`./${x.image}`} alt={x.title} loading="lazy" />}
              <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <div className="project-body">
              <div className="project-head"><h3>{x.title}</h3><span className="tag">{x.tag}</span></div>
              {x.status === 'dev' && <p className="status">{p.dev}</p>}
              <p>{x.text[lang]}</p>
              {x.metrics && (
                <dl className="metrics">
                  {x.metrics.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                </dl>
              )}
              <ul className="tech">{x.tech.map((s) => <li key={s}>{s}</li>)}</ul>
              {(x.demo || x.github) && (
                <p className="project-links">
                  {x.demo && <a href={x.demo} target="_blank" rel="noreferrer">{p.demo} ↗</a>}
                  {x.github && <a href={x.github} target="_blank" rel="noreferrer">{p.code} ↗</a>}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

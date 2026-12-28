import TechIcon from './TechIcon.jsx';

// Two copies of the list make the loop seamless; the duplicate is hidden from screen readers.
export default function Marquee({ items, reverse }) {
  return (
    <div className={reverse ? 'marquee reverse' : 'marquee'}>
      {[0, 1].map((copy) => (
        <ul key={copy} aria-hidden="true">
          {items.map((name) => <li key={name} className="card"><TechIcon name={name} />{name}</li>)}
        </ul>
      ))}
    </div>
  );
}

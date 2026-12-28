export function Heading({ id, eyebrow, title, accent }) {
  return (
    <>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={`${id}-title`}>{title} <em>{accent}</em></h2>
    </>
  );
}

export default function Section({ id, eyebrow, title, accent, children }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="container">
        <Heading id={id} eyebrow={eyebrow} title={title} accent={accent} />
        {children}
      </div>
    </section>
  );
}

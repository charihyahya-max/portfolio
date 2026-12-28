import { useEffect, useRef } from 'react';
import { formatDate } from './Certifications.jsx';

export default function Lightbox({ items, index, setIndex, t, lang }) {
  const ref = useRef(null);
  const item = items[index];
  const go = (step) => setIndex((index + step + items.length) % items.length);

  // Native <dialog> provides focus trapping, Escape and focus restoration.
  useEffect(() => { if (!ref.current.open) ref.current.showModal(); }, []);
  const close = () => ref.current.close();

  return (
    <dialog ref={ref} className="lightbox" aria-label={item.title}
      onClose={() => setIndex(null)}
      onClick={(e) => e.target === ref.current && close()}
      onKeyDown={(e) => { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); }}>
      <figure>
        <img src={`./certificates/${item.id}.webp`} alt={`${item.title} — ${item.org}`} />
        <figcaption>
          <strong>{item.title}</strong>
          <span>{item.org} · {formatDate(item, lang)}</span>
          {item.verify && <a href={item.verify} target="_blank" rel="noreferrer">{t.verify}</a>}
        </figcaption>
      </figure>
      <div className="lightbox-controls">
        <button className="btn" onClick={() => go(-1)}>‹ {t.prev}</button>
        <button className="btn primary" onClick={close}>{t.close}</button>
        <button className="btn" onClick={() => go(1)}>{t.next} ›</button>
      </div>
    </dialog>
  );
}

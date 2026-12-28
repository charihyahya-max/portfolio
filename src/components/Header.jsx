import { useEffect, useState } from 'react';

export default function Header({ t, lang, setLang, theme, setTheme }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('top');

  // Underline the section currently crossing the middle of the screen.
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach((s) => seen.observe(s));
    return () => seen.disconnect();
  }, []);

  return (
    <header className="header" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <div className="container header-row">
        <a className="brand" href="#top" aria-label="Yahya Charih">YC<span>.</span></a>
        <nav id="nav" className={open ? 'nav open' : 'nav'}>
          {Object.entries(t.nav).map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="tools">
          <button className="tool" onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')} aria-label={t.langLabel}>
            {lang === 'fr' ? 'EN' : 'FR'}
          </button>
          <button className="tool" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={t.theme}>
            {theme === 'dark' ? '☀' : '☾'}
          </button>
          <button className="tool burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="nav" aria-label={t.menu}>
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  );
}

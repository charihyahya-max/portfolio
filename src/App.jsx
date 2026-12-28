import { useEffect } from 'react';
import useReveal from './hooks/useReveal.js';
import usePreference from './hooks/usePreference.js';
import { i18n } from './data/i18n.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Certifications from './components/Certifications.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import Cursor from './components/Cursor.jsx';

export default function App() {
  const [lang, setLang] = usePreference('lang', () => 'fr');
  const [theme, setTheme] = usePreference('theme', () =>
    'dark');
  const t = i18n[lang] || i18n.fr;

  useReveal();
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);

  return (
    <>
      <a className="skip" href="#main">{t.skip}</a>
      <Header t={t} lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />
      <main id="main">
        <Hero t={t} />
        <Projects t={t} lang={lang} />
        <Skills t={t} />
        <Certifications t={t} lang={lang} />
        <About t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
      <Cursor />
    </>
  );
}

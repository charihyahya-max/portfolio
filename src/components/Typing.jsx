import { useEffect, useState } from 'react';

// Types, pauses, erases, then moves to the next role. Static with reduced motion.
export default function Typing({ words }) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [state, setState] = useState({ word: 0, length: words[0].length, erasing: false });
  const { word, length, erasing } = state;

  useEffect(() => {
    if (still) return;
    const full = words[word].length;
    const delay = !erasing && length === full ? 2200 : erasing ? 30 : 60;
    const timer = setTimeout(() => {
      if (!erasing && length === full) setState({ word, length, erasing: true });
      else if (erasing && length === 0) setState({ word: (word + 1) % words.length, length: 0, erasing: false });
      else setState({ word, length: length + (erasing ? -1 : 1), erasing });
    }, delay);
    return () => clearTimeout(timer);
  }, [word, length, erasing, words, still]);

  return (
    <>
      <span className="sr-only">{words.join(' — ')}</span>
      <span aria-hidden="true" className="typing">{words[word].slice(0, length)}</span>
    </>
  );
}

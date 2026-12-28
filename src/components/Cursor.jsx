import { useEffect, useRef } from 'react';

// Decorative dot and trailing ring. The system cursor stays visible for accessibility.
export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  useEffect(() => {
    if (!matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const move = (e) => {
      const at = `translate(${e.clientX}px, ${e.clientY}px)`;
      for (const el of [dot.current, ring.current]) { el.style.transform = at; el.style.opacity = 1; }
    };
    addEventListener('pointermove', move);
    return () => removeEventListener('pointermove', move);
  }, []);
  return (<div aria-hidden="true"><i ref={dot} className="cursor-dot" /><i ref={ring} className="cursor-ring" /></div>);
}

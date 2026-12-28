import { useEffect } from 'react';

// Fades blocks in as they scroll into view. Without JS or with reduced motion, everything is just visible.
export default function useReveal() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
    }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.section h2, .project, .cert, .group, .marquees, .about aside, .facts, .info, .form')
      .forEach((el) => { el.classList.add('reveal'); io.observe(el); });
    return () => io.disconnect();
  }, []);
}

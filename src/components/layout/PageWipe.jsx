import { useEffect, useRef } from 'react';
import { gsap } from '../../animations/gsapSetup';
import { getReducedMotion } from '../../hooks/useReducedMotion';

/** Renders the chocolate "page wipe" overlay and wires up smooth,
 * wipe-transitioned scrolling for every in-page `<a href="#...">` link. */
export default function PageWipe() {
  const wipeRef = useRef(null);

  useEffect(() => {
    const wipe = wipeRef.current;
    const reduced = getReducedMotion();

    function onClick(e) {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href');
      if (!id || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (reduced) {
        target.scrollIntoView({ behavior: 'auto' });
        return;
      }
      gsap
        .timeline()
        .to(wipe, { yPercent: -101, duration: 0.4, ease: 'power2.in' })
        .call(() => target.scrollIntoView({ behavior: 'auto' }))
        .set(wipe, { yPercent: 0 })
        .to(wipe, { yPercent: 101, duration: 0.5, ease: 'power2.out' });
    }

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return <div id="page-wipe" ref={wipeRef} />;
}

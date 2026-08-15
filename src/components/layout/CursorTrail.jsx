import { useEffect, useRef } from 'react';
import { gsap } from '../../animations/gsapSetup';
import { getReducedMotion } from '../../hooks/useReducedMotion';
import { getIsTouch } from '../../hooks/useViewport';

export default function CursorTrail() {
  const hostRef = useRef(null);

  useEffect(() => {
    if (getIsTouch() || getReducedMotion()) return;
    const host = hostRef.current;
    let last = 0;

    function onMove(e) {
      const now = Date.now();
      if (now - last < 60) return;
      last = now;
      const p = document.createElement('div');
      p.style.position = 'absolute';
      p.style.left = `${e.clientX}px`;
      p.style.top = `${e.clientY}px`;
      p.style.width = '4px';
      p.style.height = '4px';
      p.style.borderRadius = '50%';
      p.style.background = Math.random() > 0.5 ? '#FFB6C1' : '#fff';
      p.style.boxShadow = '0 0 6px 1px rgba(255,182,193,.7)';
      p.style.pointerEvents = 'none';
      host.appendChild(p);
      gsap.to(p, { y: 16, opacity: 0, duration: 0.8, ease: 'power1.out', onComplete: () => p.remove() });
    }

    document.addEventListener('mousemove', onMove);
    return () => document.removeEventListener('mousemove', onMove);
  }, []);

  return <div id="cursor-fx" ref={hostRef} />;
}

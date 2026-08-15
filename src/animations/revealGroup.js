import { gsap } from './gsapSetup';
import { getReducedMotion } from '../hooks/useReducedMotion';

/** Fades + rises a list of elements in as they individually enter the
 * viewport. `els` is an array of DOM nodes (not a selector) so it plays
 * nicely with React refs. */
export function revealGroup(els, opts = {}) {
  if (getReducedMotion()) {
    gsap.set(els, { opacity: 1, y: 0 });
    return;
  }
  els.forEach((el, i) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 34 },
      {
        opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%' },
        ...(opts.stagger ? { delay: i * opts.stagger } : {}),
      }
    );
  });
}

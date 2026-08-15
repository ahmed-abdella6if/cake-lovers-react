import { useEffect, useRef } from 'react';
import { gsap } from '../../animations/gsapSetup';
import { getReducedMotion } from '../../hooks/useReducedMotion';

const PATH_D =
  'M0,0 L1440,0 L1440,10 C1300,10 1300,45 1240,45 C1180,45 1180,15 1120,15 C1060,15 1060,55 1000,55 C940,55 940,10 880,10 C820,10 820,40 760,40 C700,40 700,18 640,18 C580,18 580,50 520,50 C460,50 460,12 400,12 C340,12 340,42 280,42 C220,42 220,20 160,20 C100,20 100,48 60,48 C30,48 10,20 0,10 Z';

export default function DripDivider({ fill = '#7B3F00' }) {
  const wrapRef = useRef(null);
  const pathRef = useRef(null);

  useEffect(() => {
    if (getReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        pathRef.current,
        { scaleY: 0.3, transformOrigin: 'top' },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: wrapRef.current, start: 'top bottom', end: 'bottom top', scrub: 0.4 },
        }
      );
    }, wrapRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="drip-divider" ref={wrapRef}>
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
        <path ref={pathRef} d={PATH_D} fill={fill} />
      </svg>
    </div>
  );
}

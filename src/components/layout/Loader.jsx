import { useEffect, useRef, useState } from 'react';
import { gsap } from '../../animations/gsapSetup';
import { getReducedMotion } from '../../hooks/useReducedMotion';

const STEPS = ['Mix', 'Bake', 'Decorate', 'Serve ❤'];

export default function Loader() {
  const [hidden, setHidden] = useState(false);
  const [activeStep, setActiveStep] = useState(-1);
  const fillRef = useRef(null);

  useEffect(() => {
    const reduced = getReducedMotion();
    if (reduced) {
      setHidden(true);
      return;
    }
    const already = sessionStorage.getItem('cl_loaded');
    const duration = already ? 300 : 1700;

    const tl = gsap.timeline({
      onComplete: () => {
        setHidden(true);
        sessionStorage.setItem('cl_loaded', '1');
      },
    });
    tl.to(fillRef.current, { width: '100%', duration: duration / 1000, ease: 'power1.inOut' });
    STEPS.forEach((_, i) => {
      tl.call(() => setActiveStep(i), null, (i * (duration / 1000)) / 4);
    });

    return () => tl.kill();
  }, []);

  return (
    <div id="loader" className={hidden ? 'hidden' : ''}>
      <svg viewBox="0 0 100 100" fill="none">
        <ellipse cx="50" cy="86" rx="34" ry="6" fill="#E9DFD2" />
        <rect x="30" y="60" width="40" height="20" rx="6" fill="#D2691E" />
        <rect x="35" y="42" width="30" height="20" rx="6" fill="#E8B978" />
        <rect x="40" y="26" width="20" height="18" rx="6" fill="#FFF5D6" />
        <circle cx="50" cy="22" r="5" fill="#FF4D6D" />
      </svg>
      <div className="loader-steps">
        {STEPS.map((s, i) => (
          <span key={s}>
            <span className={i === activeStep ? 'active' : ''}>{s}</span>
            {i < STEPS.length - 1 ? <span>·</span> : null}
          </span>
        ))}
      </div>
      <div className="loader-bar">
        <i ref={fillRef} />
      </div>
    </div>
  );
}

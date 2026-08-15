import { useEffect, useRef } from 'react';
import { gsap } from '../../animations/gsapSetup';
import { getReducedMotion } from '../../hooks/useReducedMotion';
import { getIsMobile } from '../../hooks/useViewport';
import { useLanguage } from '../../context/LanguageContext';

export default function ChapterThree() {
  const { t } = useLanguage();
  const sectionRef = useRef(null);
  const doorRef = useRef(null);
  const cakeRef = useRef(null);
  const progressRef = useRef(null);
  const screenRef = useRef(null);

  useEffect(() => {
    const reduced = getReducedMotion();
    const door = doorRef.current;
    const cakeEl = cakeRef.current;
    const progressFillEl = progressRef.current;

    // Steam particles.
    const steamEls = [];
    for (let i = 0; i < 6; i++) {
      const st = document.createElement('div');
      st.className = 'steam';
      st.style.left = `${40 + Math.random() * 20}%`;
      st.style.bottom = '30%';
      screenRef.current.appendChild(st);
      steamEls.push(st);
    }

    if (reduced) {
      gsap.set(door, { rotateX: -100 });
      gsap.set(cakeEl, { scaleY: 1, y: 0, backgroundColor: '#d2691e' });
      gsap.set(progressFillEl, { width: '100%' });
      return () => steamEls.forEach((s) => s.remove());
    }

    const ctx = gsap.context(() => {
      // Pin the whole baking section for one extra viewport of scroll, so the
      // bake plays out AS the user scrolls, and the fully-baked cake only
      // appears once they reach the very end of that scroll.
      const bakeTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current, start: 'top top', end: '+=100%',
          scrub: 0.6, pin: !getIsMobile(), anticipatePin: 1,
        },
      });
      bakeTl.to(door, { rotateX: -100, duration: 0.4, ease: 'none', transformOrigin: 'top' }, 0.15);
      bakeTl.fromTo(cakeEl, { scaleY: 0.55, y: 26 }, { scaleY: 1, y: 0, duration: 1, ease: 'none' }, 0);
      bakeTl.to(cakeEl, { backgroundColor: '#f0c877', duration: 0.5, ease: 'none' }, 0);
      bakeTl.to(cakeEl, { backgroundColor: '#d2691e', duration: 0.5, ease: 'none' }, 0.5);
      bakeTl.fromTo(progressFillEl, { width: '0%' }, { width: '100%', duration: 1, ease: 'none' }, 0);
      steamEls.forEach((s, i) => {
        bakeTl.fromTo(s, { opacity: 0, y: 0 }, { opacity: 0.6, y: -60, duration: 0.3, repeat: 2 }, 0.2 + i * 0.06);
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      steamEls.forEach((s) => s.remove());
    };
  }, []);

  return (
    <section className="story" id="baking" ref={sectionRef}>
      <div className="wrap story-grid">
        <div className="story-copy">
          <span className="eyebrow">{t('ch3.eyebrow')}</span>
          <h3>{t('ch3.title')}</h3>
          <p>{t('ch3.desc')}</p>
        </div>
        <div className="story-visual">
          <div className="oven" id="oven">
            <div className="oven-dial" />
            <div className="oven-dial2" />
            <div className="oven-screen" ref={screenRef}>
              <div className="oven-glow" />
              <div className="oven-cake" id="oven-cake" ref={cakeRef} />
              <div className="oven-progress"><i ref={progressRef} /></div>
            </div>
            <div className="oven-door" id="oven-door" ref={doorRef} />
          </div>
        </div>
      </div>
    </section>
  );
}

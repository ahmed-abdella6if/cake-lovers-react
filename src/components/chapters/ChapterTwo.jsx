import { useEffect, useRef } from 'react';
import { gsap } from '../../animations/gsapSetup';
import { getReducedMotion } from '../../hooks/useReducedMotion';
import { useLanguage } from '../../context/LanguageContext';

export default function ChapterTwo() {
  const { t } = useLanguage();
  const sectionRef = useRef(null);
  const batterRef = useRef(null);
  const whiskRef = useRef(null);

  useEffect(() => {
    if (getReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.to(batterRef.current, {
        rotate: 360, duration: 6, repeat: -1, ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top' },
      });
      gsap.to(whiskRef.current, {
        rotate: 25, duration: 0.5, yoyo: true, repeat: -1, transformOrigin: '50% 15%',
        scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="story" id="mixing" ref={sectionRef}>
      <div className="wrap story-grid" style={{ direction: 'rtl' }}>
        <div className="story-visual" style={{ direction: 'ltr' }}>
          <div className="whisk-wrap">
            <div className="batter-swirl" id="batter" ref={batterRef} />
            <div className="whisk" id="whisk" ref={whiskRef}>🥄</div>
          </div>
        </div>
        <div className="story-copy" style={{ direction: 'ltr' }}>
          <span className="eyebrow">{t('ch2.eyebrow')}</span>
          <h3>{t('ch2.title')}</h3>
          <p>{t('ch2.desc')}</p>
        </div>
      </div>
    </section>
  );
}

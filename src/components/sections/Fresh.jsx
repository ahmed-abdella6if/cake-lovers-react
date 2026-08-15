import { useEffect, useRef } from 'react';
import { gsap } from '../../animations/gsapSetup';
import { getReducedMotion } from '../../hooks/useReducedMotion';
import { useLanguage } from '../../context/LanguageContext';
import { FRESH } from '../../utils/data';

export default function Fresh() {
  const { t, lang } = useLanguage();
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const cards = cardRefs.current.filter(Boolean);
    if (getReducedMotion()) {
      gsap.set(cards, { opacity: 1 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap
        .timeline({ scrollTrigger: { trigger: sectionRef.current, start: 'top 65%' } })
        .fromTo(cards, { opacity: 0, y: 40, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, stagger: 0.12, duration: 0.7, ease: 'back.out(1.4)' });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="fresh" ref={sectionRef}>
      <div className="section-head wrap">
        <span className="eyebrow">{t('fresh.eyebrow')}</span>
        <h2>{t('fresh.title')}</h2>
      </div>
      <div className="wrap">
        <div className="fresh-oven" id="fresh-oven"><span>{t('fresh.note')}</span></div>
        <div className="fresh-grid" id="fresh-grid">
          {FRESH.map((f, i) => (
            <div className="fresh-card" key={i} ref={(el) => (cardRefs.current[i] = el)}>
              <div className="fresh-thumb">{f.icon}</div>
              <h5>{lang === 'ar' ? f.nameAr : f.name}</h5>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

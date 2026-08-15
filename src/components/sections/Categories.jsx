import { useEffect, useRef } from 'react';
import { gsap } from '../../animations/gsapSetup';
import { revealGroup } from '../../animations/revealGroup';
import { useLanguage } from '../../context/LanguageContext';
import { CATEGORIES } from '../../utils/data';

export default function Categories() {
  const { t, lang } = useLanguage();
  const cardRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      revealGroup(cardRefs.current.filter(Boolean), { stagger: 0.08 });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="categories">
      <div className="section-head wrap">
        <span className="eyebrow">{t('categories.eyebrow')}</span>
        <h2>{t('categories.title')}</h2>
        <p>{t('categories.desc')}</p>
      </div>
      <div className="wrap cat-grid" id="categories-grid">
        {CATEGORIES.map((c, i) => (
          <div className="cat-card" key={i} ref={(el) => (cardRefs.current[i] = el)}>
            <span className="cat-icon">{c.icon}</span>
            <h4>{lang === 'ar' ? c.nameAr : c.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}

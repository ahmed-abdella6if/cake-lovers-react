import { useEffect, useRef } from 'react';
import { gsap } from '../../animations/gsapSetup';
import { revealGroup } from '../../animations/revealGroup';
import { useLanguage } from '../../context/LanguageContext';
import { BESTSELLERS } from '../../utils/data';

export default function BestSellers() {
  const { t, lang } = useLanguage();
  const cardRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      revealGroup(cardRefs.current.filter(Boolean), { stagger: 0.1 });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="bestsellers">
      <div className="section-head wrap">
        <span className="eyebrow">{t('bestsellers.eyebrow')}</span>
        <h2>{t('bestsellers.title')}</h2>
        <p>{t('bestsellers.desc')}</p>
      </div>
      <div className="wrap card-grid" id="bestsellers-grid">
        {BESTSELLERS.map((item, i) => (
          <div className="prod-card" key={i} ref={(el) => (cardRefs.current[i] = el)}>
            <div className="prod-thumb">{item.icon}</div>
            <span className="tag">{lang === 'ar' ? item.tagAr : item.tag}</span>
            <h4>{lang === 'ar' ? item.nameAr : item.name}</h4>
            <div className="prod-row">
              <span className="price">{item.price}</span>
              <button className="add-btn" aria-label={`Add ${item.name} to cart`}>+</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

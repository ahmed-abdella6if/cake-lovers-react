import { useEffect, useRef, useState } from 'react';
import { gsap } from '../../animations/gsapSetup';
import { revealGroup } from '../../animations/revealGroup';
import { useLanguage } from '../../context/LanguageContext';
import { REVIEWS } from '../../utils/data';

export default function Testimonials() {
  const { t, lang } = useLanguage();
  const cardRefs = useRef([]);
  const [cracked, setCracked] = useState(() => REVIEWS.map(() => false));

  useEffect(() => {
    const ctx = gsap.context(() => {
      revealGroup(cardRefs.current.filter(Boolean), { stagger: 0.1 });
    });
    return () => ctx.revert();
  }, []);

  function toggle(i) {
    setCracked((prev) => prev.map((v, idx) => (idx === i ? !v : v)));
  }

  return (
    <section id="testimonials">
      <div className="section-head wrap">
        <span className="eyebrow">{t('testimonials.eyebrow')}</span>
        <h2>{t('testimonials.title')}</h2>
        <p>{t('testimonials.desc')}</p>
      </div>
      <div className="wrap cookie-grid" id="cookie-grid">
        {REVIEWS.map((r, i) => (
          <div
            className={`cookie-card${cracked[i] ? ' cracked' : ''}`}
            key={i}
            ref={(el) => (cardRefs.current[i] = el)}
            role="button"
            tabIndex={0}
            aria-label={`Review from ${r.name}, tap to read more`}
            onClick={() => toggle(i)}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(i); } }}
          >
            <div className="cookie-inner">
              <div className="stars">★★★★★</div>
              <p>{lang === 'ar' ? r.textAr : r.text}</p>
              <div className="name">{r.name}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

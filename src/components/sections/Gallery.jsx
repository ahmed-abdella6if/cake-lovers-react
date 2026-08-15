import { useEffect, useRef } from 'react';
import { gsap } from '../../animations/gsapSetup';
import { revealGroup } from '../../animations/revealGroup';
import { useLanguage } from '../../context/LanguageContext';
import { GALLERY_ITEMS } from '../../utils/data';

export default function Gallery() {
  const { t } = useLanguage();
  const itemRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      revealGroup(itemRefs.current.filter(Boolean), { stagger: 0.08 });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="gallery">
      <div className="section-head wrap">
        <span className="eyebrow">{t('gallery.eyebrow')}</span>
        <h2>{t('gallery.title')}</h2>
      </div>
      <div className="wrap masonry" id="masonry">
        {GALLERY_ITEMS.map((g, i) => (
          <div className="masonry-item" key={i} ref={(el) => (itemRefs.current[i] = el)}>
            <div className="ph">{g}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

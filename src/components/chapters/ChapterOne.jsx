import { useEffect, useRef } from 'react';
import { gsap } from '../../animations/gsapSetup';
import { getReducedMotion } from '../../hooks/useReducedMotion';
import { useLanguage } from '../../context/LanguageContext';

const INGREDIENTS = [
  { icon: '🥚', style: { left: '4%', top: '10%' } },
  { icon: '🥛', style: { right: '4%', top: '6%' } },
  { icon: '🌾', style: { left: 0, top: '50%' } },
  { icon: '🍫', style: { right: 0, top: '46%' } },
  { icon: '🧈', style: { left: '8%', bottom: '4%' } },
  { icon: '🍚', style: { right: '8%', bottom: 0 } },
];

export default function ChapterOne() {
  const { t } = useLanguage();
  const sectionRef = useRef(null);
  const bowlRef = useRef(null);
  const chipRefs = useRef([]);

  useEffect(() => {
    const reduced = getReducedMotion();
    const chips = chipRefs.current.filter(Boolean);
    const bowl = bowlRef.current;
    if (reduced) {
      gsap.set(chips, { opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      // Fixed to the story section's own scroll range, and finished well
      // before its bottom — so the drop plays out as soon as the section
      // enters the viewport, and finishes before Chapter Two takes over.
      const tl = gsap.timeline({
        scrollTrigger: { trigger: sectionRef.current, start: 'top 90%', end: 'top 15%', scrub: 0.6 },
      });
      chips.forEach((c, i) => {
        tl.fromTo(c, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.4 }, i * 0.08);
      });
      // .story-visual is 420px tall and flex-centers the 120px-tall bowl, so
      // the bowl's opening sits at roughly 36%-50% of the container height.
      // Ingredients converge just inside that opening, not past the base.
      chips.forEach((c, i) => {
        tl.to(
          c,
          {
            left: '50%', right: 'auto', top: `${43 + (i % 3) * 2}%`, xPercent: -50,
            scale: 0.22, opacity: 0, rotate: (i % 2 ? 1 : -1) * 40,
            duration: 0.9, ease: 'power2.in',
          },
          0.45 + i * 0.05
        );
      });
      tl.to(bowl, { rotate: 8, duration: 0.4, yoyo: true, repeat: 1 }, 0.85);
      tl.fromTo(bowl, { y: 0 }, { y: -6, duration: 0.15, yoyo: true, repeat: 3 }, 0.5);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="story" id="story" ref={sectionRef}>
      <div className="wrap story-grid">
        <div className="story-copy">
          <span className="eyebrow">{t('ch1.eyebrow')}</span>
          <h3>{t('ch1.title')}</h3>
          <p>{t('ch1.desc')}</p>
        </div>
        <div className="story-visual" id="ingredients-stage">
          <div className="bowl" id="bowl" ref={bowlRef} />
          {INGREDIENTS.map((ing, i) => (
            <div
              className="ingredient-chip"
              key={i}
              ref={(el) => (chipRefs.current[i] = el)}
              style={ing.style}
            >
              {ing.icon}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

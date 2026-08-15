import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../../animations/gsapSetup';
import { getReducedMotion } from '../../hooks/useReducedMotion';
import { useLanguage } from '../../context/LanguageContext';
import Button from '../ui/Button';

const CONFETTI_COLORS = ['#FF4D6D', '#FFB6C1', '#D2691E', '#7B3F00', '#fff'];
const BALLOON_COLORS = ['#FF4D6D', '#FFB6C1', '#D2691E'];

export default function Celebrate() {
  const { t } = useLanguage();
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const reduced = getReducedMotion();
    let fired = false;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 60%',
      onEnter: () => {
        if (fired) return;
        fired = true;
        if (reduced) {
          gsap.set(section.querySelectorAll('.flame'), { scale: 1 });
          return;
        }
        gsap.to(section.querySelectorAll('.flame'), { scale: 1, stagger: 0.15, duration: 0.3, ease: 'back.out(3)' });

        for (let i = 0; i < 40; i++) {
          const c = document.createElement('div');
          c.className = 'confetti-piece';
          c.style.left = `${Math.random() * 100}%`;
          c.style.background = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
          c.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
          section.appendChild(c);
          gsap.fromTo(c, { opacity: 1, y: -20, rotate: 0 }, {
            y: 420 + Math.random() * 140, x: (Math.random() - 0.5) * 160, rotate: Math.random() * 720 - 360,
            opacity: 0, duration: 2.2 + Math.random() * 1.2, delay: Math.random() * 0.5, ease: 'power1.in',
            onComplete: () => c.remove(),
          });
        }

        for (let b = 0; b < 5; b++) {
          const bal = document.createElement('div');
          bal.className = 'balloon';
          bal.style.left = `${10 + b * 18}%`;
          bal.style.background = `radial-gradient(circle at 35% 30%, #fff8, ${BALLOON_COLORS[b % BALLOON_COLORS.length]})`;
          section.appendChild(bal);
          gsap.to(bal, { opacity: 0.9, y: -460, duration: 4 + Math.random(), delay: b * 0.15, ease: 'power1.out', onComplete: () => bal.remove() });
        }
      },
    });

    return () => {
      trigger.kill();
      section.querySelectorAll('.confetti-piece, .balloon').forEach((el) => el.remove());
    };
  }, []);

  return (
    <section id="celebrate" ref={sectionRef}>
      <div className="celebrate-inner">
        <span className="eyebrow">{t('celebrate.eyebrow')}</span>
        <h2 style={{ color: 'var(--chocolate)', fontSize: 'clamp(2rem,4vw,3rem)', marginTop: '.6rem' }}>{t('celebrate.title')}</h2>
        <div className="candles">
          {[0, 1, 2, 3, 4].map((i) => (
            <div className="candle" key={i}><div className="flame" /></div>
          ))}
        </div>
        <Button href="#footer-contact" variant="primary">{t('celebrate.cta')}</Button>
      </div>
    </section>
  );
}

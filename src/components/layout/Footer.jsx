import { useEffect, useRef } from 'react';
import { gsap } from '../../animations/gsapSetup';
import { getReducedMotion } from '../../hooks/useReducedMotion';
import { useLanguage } from '../../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const cupcakeRefs = useRef([]);

  useEffect(() => {
    const reduced = getReducedMotion();
    const cleanups = [];
    cupcakeRefs.current.forEach((cup) => {
      if (!cup) return;
      const flame = cup.querySelector('.footer-flame');
      const onEnter = () => {
        if (!reduced) gsap.to(flame, { scale: 1, duration: 0.25, ease: 'back.out(3)' });
        else flame.style.transform = 'translateX(-50%) scale(1)';
      };
      const onLeave = () => gsap.to(flame, { scale: 0, duration: 0.2 });
      cup.addEventListener('mouseenter', onEnter);
      cup.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        cup.removeEventListener('mouseenter', onEnter);
        cup.removeEventListener('mouseleave', onLeave);
      });
    });
    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <footer id="footer-contact">
      <div className="table-top" id="table-top">
        {[0, 1, 2, 3].map((i) => (
          <div className="footer-cupcake" key={i} ref={(el) => (cupcakeRefs.current[i] = el)}>
            <div className="footer-flame" />
            <div className="cup">🧁</div>
          </div>
        ))}
      </div>
      <div className="wrap footer-content">
        <div>
          <h5>{t('footer.brand')}</h5>
          <p style={{ color: '#6b5745', fontSize: '.86rem', lineHeight: 1.7, maxWidth: '32ch' }}>{t('footer.brandDesc')}</p>
        </div>
        <div>
          <h5>{t('footer.explore')}</h5>
          <ul>
            <li><a href="#bestsellers">{t('nav.menu')}</a></li>
            <li><a href="#categories">{t('nav.collections')}</a></li>
            <li><a href="#gallery">{t('nav.gallery')}</a></li>
            <li><a href="#story">{t('footer.ourStory')}</a></li>
          </ul>
        </div>
        <div>
          <h5>{t('footer.visit')}</h5>
          <ul>
            <li>{t('footer.hours')}</li>
            <li>{t('footer.address')}</li>
            <li>{t('footer.city')}</li>
          </ul>
        </div>
        <div>
          <h5>{t('footer.sayHello')}</h5>
          <ul>
            <li><a href="mailto:hello@cakelovers.com">hello@cakelovers.com</a></li>
            <li><a href="tel:+20000000000">+20 000 000 000</a></li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span id="copyright-line">© {new Date().getFullYear()} {t('footer.copyright')}</span>
        <span>{t('footer.tagline')}</span>
      </div>
    </footer>
  );
}

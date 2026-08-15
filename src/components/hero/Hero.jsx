import { useEffect, useRef } from 'react';
import { gsap } from '../../animations/gsapSetup';
import { getReducedMotion } from '../../hooks/useReducedMotion';
import { getIsMobile } from '../../hooks/useViewport';
import { useLanguage } from '../../context/LanguageContext';
import { HERO_FLOATER_EMOJIS } from '../../utils/data';
import Button from '../ui/Button';

export default function Hero() {
  const { t, heroWords } = useLanguage();
  const floatersRef = useRef(null);
  const titleRef = useRef(null);
  const cakeRef = useRef(null);
  const stageRef = useRef(null);
  const cupcakeRef = useRef(null);
  const mountedWithLang = useRef(heroWords);

  // Floating background emoji, animated with gentle looping drift.
  useEffect(() => {
    const reduced = getReducedMotion();
    const host = floatersRef.current;
    const count = getIsMobile() ? 5 : 9;
    const tweens = [];
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'floater';
      el.textContent = HERO_FLOATER_EMOJIS[i % HERO_FLOATER_EMOJIS.length];
      el.style.left = `${5 + Math.random() * 90}%`;
      el.style.top = `${8 + Math.random() * 78}%`;
      el.style.fontSize = `${1.1 + Math.random() * 1.2}rem`;
      host.appendChild(el);
      if (!reduced) {
        tweens.push(
          gsap.to(el, {
            y: (Math.random() > 0.5 ? 1 : -1) * (18 + Math.random() * 18),
            x: (Math.random() > 0.5 ? 1 : -1) * (10 + Math.random() * 10),
            rotate: (Math.random() > 0.5 ? 1 : -1) * 10,
            duration: 4 + Math.random() * 3,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          })
        );
      }
    }
    return () => {
      tweens.forEach((tw) => tw.kill());
      host.innerHTML = '';
    };
  }, []);

  // Hero title char-split reveal + cupcake flyer + sparkle burst. Runs once
  // on mount using whatever language is active at that point.
  useEffect(() => {
    const reduced = getReducedMotion();
    const title = titleRef.current;
    const words = title.querySelectorAll('.word');
    words.forEach((w) => {
      const text = w.textContent;
      w.innerHTML = '';
      text.split('').forEach((ch) => {
        const s = document.createElement('span');
        s.className = 'char';
        s.textContent = ch;
        s.style.opacity = reduced ? 1 : 0;
        w.appendChild(s);
      });
    });

    function sparkleBurst() {
      const stage = stageRef.current;
      for (let i = 0; i < 10; i++) {
        const sp = document.createElement('div');
        sp.className = 'sparkle';
        sp.style.left = `${30 + Math.random() * 40}%`;
        sp.style.top = `${Math.random() * 30}%`;
        stage.appendChild(sp);
        gsap.fromTo(
          sp,
          { opacity: 0, scale: 0 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.3,
            delay: i * 0.04,
            onComplete: () => gsap.to(sp, { opacity: 0, duration: 0.5, delay: 0.2, onComplete: () => sp.remove() }),
          }
        );
      }
    }

    function flyCupcake() {
      const cup = cupcakeRef.current;
      if (reduced) return;
      gsap.set(cup, { opacity: 1 });
      gsap.fromTo(
        cup,
        { left: '-8%', top: '20%', rotate: -10 },
        {
          left: '104%',
          top: '6%',
          rotate: 10,
          duration: 1.6,
          ease: 'power1.inOut',
          onComplete: () => {
            gsap.to(cup, { opacity: 0, duration: 0.4 });
            sparkleBurst();
          },
        }
      );
    }

    if (!reduced) {
      const chars = title.querySelectorAll('.char');
      gsap.fromTo(chars, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.02, ease: 'power3.out', delay: 0.4, onComplete: flyCupcake });
    } else {
      flyCupcake();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the visible words in sync if the language changes after the initial
  // reveal has already played (swap text only, without re-triggering the
  // per-character animation).
  useEffect(() => {
    if (mountedWithLang.current === heroWords) return;
    const words = titleRef.current.querySelectorAll('.word');
    words.forEach((w, i) => {
      if (heroWords[i]) w.textContent = heroWords[i];
    });
  }, [heroWords]);

  // Hero cake: builds strawberries/sprinkles once, then scrubs a scroll
  // timeline that assembles the cake as the hero section scrolls away.
  useEffect(() => {
    const reduced = getReducedMotion();
    const cake = cakeRef.current;
    if (reduced) {
      gsap.set(['#hero .drip', '#hero .cream-swirl', '#hero .straw', '#hero .sprinkle', '#hero .cherry-top'], { opacity: 1, scale: 1 });
      return;
    }

    const strawPositions = [[30, '22%'], [70, '22%'], [50, '40%'], [20, '55%'], [80, '55%']];
    strawPositions.forEach(([left, top]) => {
      const s = document.createElement('div');
      s.className = 'straw';
      s.style.left = `${left}%`;
      s.style.top = top;
      cake.appendChild(s);
    });
    const sprinkleColors = ['#FF4D6D', '#FFB6C1', '#D2691E', '#fff'];
    for (let i = 0; i < 26; i++) {
      const sp = document.createElement('div');
      sp.className = 'sprinkle';
      sp.style.left = `${Math.random() * 90 + 5}%`;
      sp.style.top = `${Math.random() * 70 + 5}%`;
      sp.style.background = sprinkleColors[i % sprinkleColors.length];
      sp.style.transform = `rotate(${Math.random() * 360}deg)`;
      cake.appendChild(sp);
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 0.6 } });
      tl.to(cake, { rotateY: 18, duration: 1 }, 0);
      tl.to(cake.querySelector('.cherry-top'), { scale: 1, duration: 1 }, 0.05);
      tl.to(cake.querySelectorAll('.straw'), { opacity: 1, scale: 1, stagger: 0.05, duration: 1 }, 0.15);
      tl.to(cake.querySelectorAll('.sprinkle'), { opacity: 1, stagger: 0.015, duration: 1 }, 0.35);
    });

    return () => {
      ctx.revert();
      cake.querySelectorAll('.straw, .sprinkle').forEach((el) => el.remove());
    };
  }, []);

  return (
    <section id="hero">
      <div id="hero-floaters" ref={floatersRef} />
      <div className="hero-bg-blob" style={{ width: 520, height: 520, left: -160, top: '10%', background: 'radial-gradient(circle,var(--pink-soft),transparent 70%)' }} />
      <div className="hero-bg-blob" style={{ width: 460, height: 460, right: -140, bottom: 0, background: 'radial-gradient(circle,var(--vanilla),transparent 70%)' }} />

      <div className="hero-inner wrap">
        <div className="hero-eyebrow">
          <span className="line" />
          <span className="eyebrow">{t('hero.eyebrow')}</span>
          <span className="line" />
        </div>
        <h1 className="hero-title" id="hero-title" ref={titleRef} aria-label="Made With Love. Baked To Perfection.">
          <span className="word">Made</span> <span className="word">With</span> <span className="word">Love.</span>
          <br />
          <span className="word">Baked</span> <span className="word">To</span> <span className="word">Perfection.</span>
        </h1>

        <div className="cake-stage" ref={stageRef}>
          <div id="cake" ref={cakeRef}>
            <div className="cherry-top" />
            <div className="tier" id="tier-3" />
            <div className="tier" id="tier-2" />
            <div className="tier" id="tier-1" />
          </div>
          <div className="plate" />
          <div id="cupcake-flyer" ref={cupcakeRef}>🧁</div>
        </div>

        <p className="hero-sub">{t('hero.sub')}</p>
        <div className="hero-ctas">
          <Button href="#bestsellers" variant="primary">{t('hero.cta1')}</Button>
          <Button href="#story" variant="ghost">{t('hero.cta2')}</Button>
        </div>
      </div>

      <div className="scroll-cue">
        <span>Scroll</span>
        <div className="stick"><i /></div>
      </div>
    </section>
  );
}

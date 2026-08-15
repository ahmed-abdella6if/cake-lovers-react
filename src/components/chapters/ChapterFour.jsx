import { useEffect, useRef, useState } from 'react';
import { gsap } from '../../animations/gsapSetup';
import { getReducedMotion } from '../../hooks/useReducedMotion';
import { getIsMobile } from '../../hooks/useViewport';
import { useLanguage } from '../../context/LanguageContext';

const PIPE_POSITIONS = [
  [18, '6%'], [38, '4%'], [62, '4%'], [82, '6%'],
  [12, '32%'], [32, '30%'], [68, '30%'], [88, '32%'],
  [10, '60%'], [30, '58%'], [70, '58%'], [90, '60%'],
];

const TOPPINGS = [
  ['🍓', '30%', '22%'], ['🍫', '70%', '22%'], ['🌸', '50%', '12%'],
  ['🍓', '20%', '40%'], ['🍫', '80%', '40%'], ['🌸', '38%', '55%'],
  ['🍓', '62%', '55%'], ['🍫', '50%', '30%'],
];

const SPRINKLE_COLORS = ['#FF4D6D', '#FFB6C1', '#D2691E', '#fff'];

const DRIP_PATH = 'M0,0 L230,0 L230,6 C210,6 210,26 195,26 C180,26 180,10 165,10 C150,10 150,30 135,30 C120,30 120,8 105,8 C90,8 90,22 75,22 C60,22 60,6 45,6 C30,6 30,24 15,24 C6,24 2,10 0,4 Z';

export default function ChapterFour() {
  const { t } = useLanguage();
  const sectionRef = useRef(null);
  const cakeRef = useRef(null);
  const frostingRef = useRef(null);
  const badgeRef = useRef(null);
  const tier3Ref = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const reduced = getReducedMotion();
    const cake = cakeRef.current;
    const frostingCoat = frostingRef.current;
    const badge = badgeRef.current;

    // Phase 2 — piping: cream dots along each tier's rim.
    const dots = PIPE_POSITIONS.map(([left, top]) => {
      const d = document.createElement('div');
      d.className = 'cream-dot';
      d.style.left = `${left}%`;
      d.style.top = top;
      cake.appendChild(d);
      return d;
    });

    // Phase 3 — toppings: fruit, chocolate & flowers placed one by one.
    const toppings = TOPPINGS.map(([icon, left, top]) => {
      const el = document.createElement('div');
      el.className = 'topping';
      el.textContent = icon;
      el.style.left = left;
      el.style.top = top;
      cake.appendChild(el);
      return el;
    });

    // Phase 4 — finishing: a light dusting of sprinkles.
    const sprinkles = [];
    for (let i = 0; i < 30; i++) {
      const sp = document.createElement('div');
      sp.className = 'sprinkle';
      sp.style.left = `${Math.random() * 90 + 5}%`;
      sp.style.top = `${Math.random() * 70 + 5}%`;
      sp.style.background = SPRINKLE_COLORS[i % SPRINKLE_COLORS.length];
      cake.appendChild(sp);
      sprinkles.push(sp);
    }

    // Chocolate drip, layered in during the frosting phase, on the TOP tier.
    const dripWrap = document.createElement('div');
    dripWrap.className = 'drip';
    dripWrap.innerHTML = `<svg viewBox="0 0 230 34" width="100%" height="34" preserveAspectRatio="none"><path d="${DRIP_PATH}" fill="#7B3F00"/></svg>`;
    tier3Ref.current.prepend(dripWrap);

    const cherryTop = cake.querySelector('[data-part]');

    if (reduced) {
      gsap.set([...sprinkles, ...toppings, ...dots, cherryTop], { opacity: 1, scale: 1 });
      gsap.set(dripWrap, { opacity: 1 });
      gsap.set(frostingCoat, { clipPath: 'inset(0 0 0% 0)' });
      gsap.set(badge, { opacity: 1, y: 0, scale: 1 });
      setActiveStep(3);
      return () => {
        dots.forEach((d) => d.remove());
        toppings.forEach((el) => el.remove());
        sprinkles.forEach((s) => s.remove());
        dripWrap.remove();
      };
    }

    const ctx = gsap.context(() => {
      const decoTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current, start: 'top top', end: '+=140%',
          scrub: 0.6, pin: !getIsMobile(), anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            setActiveStep(p < 0.22 ? 0 : p < 0.48 ? 1 : p < 0.8 ? 2 : 3);
          },
        },
      });

      // Phase 1 — Frosting spreads down over the bare cake, top to bottom.
      decoTl.fromTo(frostingCoat, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.22, ease: 'none' }, 0);
      decoTl.fromTo(dripWrap, { opacity: 0, scaleY: 0 }, { opacity: 1, scaleY: 1, duration: 0.2, transformOrigin: 'top', ease: 'none' }, 0.05);

      // Phase 2 — Piping: cream dots pop in along the rims.
      decoTl.fromTo(dots, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, stagger: 0.02, duration: 0.24, ease: 'back.out(2)' }, 0.22);

      // Phase 3 — Toppings placed one at a time.
      decoTl.fromTo(toppings, { opacity: 0, y: -16, scale: 0 }, { opacity: 1, y: 0, scale: 1, stagger: 0.04, duration: 0.3, ease: 'back.out(2.2)' }, 0.48);
      decoTl.fromTo(cherryTop, { scale: 0 }, { scale: 1, duration: 0.15 }, 0.5);

      // Phase 4 — Finishing: sprinkles dust down, then the reveal.
      decoTl.fromTo(sprinkles, { opacity: 0 }, { opacity: 1, stagger: 0.008, duration: 0.2 }, 0.8);
      decoTl.fromTo(badge, { opacity: 0, y: 14, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.2, ease: 'back.out(2)' }, 0.92);
    }, sectionRef);

    return () => {
      ctx.revert();
      dots.forEach((d) => d.remove());
      toppings.forEach((el) => el.remove());
      sprinkles.forEach((s) => s.remove());
      dripWrap.remove();
    };
  }, []);

  const steps = [
    t('deco.step1'), t('deco.step2'), t('deco.step3'), t('deco.step4'),
  ];

  return (
    <section className="story" id="decorating" ref={sectionRef}>
      <div className="wrap story-grid">
        <div className="story-copy">
          <span className="eyebrow">{t('deco.eyebrow')}</span>
          <h3>{t('deco.title')}</h3>
          <p>{t('deco.desc')}</p>
          <ul className="deco-steps" id="deco-steps">
            {steps.map((label, i) => (
              <li key={i} data-step={i} className={activeStep === i ? 'active' : ''}>
                <span className="deco-step-num">{String(i + 1).padStart(2, '0')}</span>
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="story-visual deco-visual" style={{ height: 460 }}>
          <div className="cake-stage" style={{ width: 'min(78vw,380px)', height: 380 }} id="deco-cake-stage">
            {/*
              Tiers render in DOM order dtier-3 (132px) -> dtier-2 (180px) ->
              dtier-1 (230px, widest). Normal block flow stacks the first
              child at the TOP, so the narrowest tier sits on top and the
              widest tier sits on the plate — i.e. right-side-up, tapering
              upward like a real cake. Do not reverse this order.
            */}
            <div id="deco-cake" ref={cakeRef}>
              <div className="frosting-coat" id="frosting-coat" ref={frostingRef} />
              <div className="cherry-top" data-part />
              <div className="tier" id="dtier-3" ref={tier3Ref} />
              <div className="tier" id="dtier-2" />
              <div className="tier" id="dtier-1" />
            </div>
            <div className="plate" />
          </div>
          <div className="deco-finished-badge" id="deco-finished-badge" ref={badgeRef}>
            <span>✨</span><span>{t('deco.done')}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

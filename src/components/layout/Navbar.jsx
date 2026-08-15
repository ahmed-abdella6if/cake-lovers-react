import { useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from '../../animations/gsapSetup';
import { useLanguage } from '../../context/LanguageContext';
import LangToggle from '../ui/LangToggle';
import MobileMenu from './MobileMenu';

const LINKS = [
  ['#hero', 'nav.home'],
  ['#bestsellers', 'nav.menu'],
  ['#categories', 'nav.collections'],
  ['#story', 'nav.about'],
  ['#gallery', 'nav.gallery'],
  ['#footer-contact', 'nav.contact'],
];

export default function Navbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      start: 60,
      onUpdate: (self) => setScrolled(self.scroll() > 60),
    });
    return () => trigger.kill();
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <header id="site-header" ref={headerRef} className={scrolled ? 'scrolled' : ''}>
        <nav className="wrap">
          <div className="logo">
            <svg viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="19" stroke="#7B3F00" strokeWidth="1.5" />
              <path d="M13 24c0-4 3-6 7-6s7 2 7 6" stroke="#7B3F00" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="20" cy="14" r="2.4" fill="#FF4D6D" />
            </svg>
            Cake Lovers
          </div>
          <ul className="nav-links">
            {LINKS.map(([href, key]) => (
              <li key={href}>
                <a href={href}>{t(key)}</a>
              </li>
            ))}
          </ul>
          <div className="nav-right">
            <LangToggle id="lang-toggle" />
            <a href="#footer-contact" className="btn btn-primary" style={{ padding: '.75rem 1.5rem', fontSize: '.78rem' }}>
              {t('nav.order')}
            </a>
            <div
              className={`burger${menuOpen ? ' open' : ''}`}
              id="burger"
              role="button"
              tabIndex={0}
              aria-label="Toggle menu"
              onClick={() => setMenuOpen((v) => !v)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setMenuOpen((v) => !v); }}
            >
              <span /><span /><span />
            </div>
          </div>
        </nav>
      </header>
      <MobileMenu open={menuOpen} onLinkClick={closeMenu} />
    </>
  );
}

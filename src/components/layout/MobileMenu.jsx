import { useLanguage } from '../../context/LanguageContext';
import LangToggle from '../ui/LangToggle';

const LINKS = [
  ['#hero', 'nav.home'],
  ['#bestsellers', 'nav.menu'],
  ['#categories', 'nav.collections'],
  ['#story', 'nav.about'],
  ['#gallery', 'nav.gallery'],
  ['#footer-contact', 'nav.contact'],
];

export default function MobileMenu({ open, onLinkClick }) {
  const { t } = useLanguage();

  return (
    <div id="mobile-menu" className={open ? 'open' : ''}>
      {LINKS.map(([href, key]) => (
        <a key={href} href={href} onClick={onLinkClick}>
          {t(key)}
        </a>
      ))}
      <LangToggle id="lang-toggle-mobile" />
    </div>
  );
}

import { useLanguage } from '../../context/LanguageContext';

export default function LangToggle({ id }) {
  const { lang, setLang } = useLanguage();

  return (
    <div className="lang-toggle" id={id} role="group" aria-label="Language">
      <button type="button" className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>
        EN
      </button>
      <button type="button" className={lang === 'ar' ? 'active' : ''} onClick={() => setLang('ar')}>
        العربية
      </button>
    </div>
  );
}

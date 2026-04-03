import { useLanguage } from '../context/LanguageContext';

export default function LanguageToggle() {
  const { language, switchLanguage, LANG_OPTIONS } = useLanguage();

  return (
    <div className="language-toggle">
      {LANG_OPTIONS.map(opt => (
        <button
          key={opt.code}
          className={`lang-btn ${language === opt.code ? 'active' : ''}`}
          onClick={() => switchLanguage(opt.code)}
          title={opt.label}
        >
          <span className="lang-flag">{opt.flag}</span>
          <span className="lang-label">{opt.label}</span>
        </button>
      ))}
    </div>
  );
}

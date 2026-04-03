import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import LanguageToggle from '../components/LanguageToggle';

export default function Landing() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <div className="landing-bg-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
      
      <header className="landing-header">
        <div className="landing-brand">
          <span className="brand-heart">💙</span>
          <h1>{t('appName')}</h1>
        </div>
        <LanguageToggle />
      </header>

      <main className="landing-main">
        <div className="landing-hero">
          <div className="hero-emoji">🤗</div>
          <h2 className="hero-title">{t('tagline')}</h2>
          <p className="hero-subtitle">{t('yourCompanion')}</p>
          
          <div className="hero-actions">
            <button className="btn btn-primary btn-lg pulse" onClick={() => navigate('/chat')}>
              💬 {t('talkNow')}
            </button>
            <button className="btn btn-warning btn-lg" onClick={() => navigate('/checkin')}>
              🌿 {t('feelingLow')}
            </button>
          </div>

          <div className="hero-auth">
            <button className="btn btn-outline" onClick={() => navigate('/login')}>{t('login')}</button>
            <button className="btn btn-outline" onClick={() => navigate('/register')}>{t('register')}</button>
          </div>
        </div>

        <div className="landing-features">
          <div className="feature-card">
            <span className="feature-icon">🎯</span>
            <h3>{t('checkIn')}</h3>
            <p>Daily emotion tracking with voice and text support.</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🤖</span>
            <h3>{t('chat')}</h3>
            <p>Empathetic AI buddy available 24/7 in your language.</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">👨‍👩‍👧</span>
            <h3>{t('contacts')}</h3>
            <p>Automated alerts to your loved ones when you need them.</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🎤</span>
            <h3>{t('voiceInput')}</h3>
            <p>Talk naturally — no typing required for your comfort.</p>
          </div>
        </div>
      </main>

      <footer className="landing-footer">
        <p>Made with 💙 for everyone who needs a friend</p>
      </footer>
    </div>
  );
}

import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar() {
  const { user } = useAuth();
  const { t } = useLanguage();

  if (!user) return null;

  return (
    <nav className="navbar">
      <div className="nav-links">
        <NavLink to="/dashboard" className={({ isActive }: { isActive: boolean }) => isActive ? 'nav-link active' : 'nav-link'}>
          <div className="nav-icon-wrapper"><span>🏠</span></div>
          <span className="nav-text">{t('home')}</span>
        </NavLink>
        <NavLink to="/chat" className={({ isActive }: { isActive: boolean }) => isActive ? 'nav-link active' : 'nav-link'}>
          <div className="nav-icon-wrapper"><span>💬</span></div>
          <span className="nav-text">{t('chat')}</span>
        </NavLink>
        <NavLink to="/checkin" className={({ isActive }: { isActive: boolean }) => isActive ? 'nav-link active' : 'nav-link'}>
          <div className="nav-icon-wrapper"><span>📊</span></div>
          <span className="nav-text">{t('mood')}</span>
        </NavLink>
        <NavLink to="/caregiver" className={({ isActive }: { isActive: boolean }) => isActive ? 'nav-link active' : 'nav-link'}>
          <div className="nav-icon-wrapper"><span>👨‍👩‍👧‍👦</span></div>
          <span className="nav-text">{t('caregiverDashboard') || 'Care'}</span>
        </NavLink>
        <NavLink to="/settings" className={({ isActive }: { isActive: boolean }) => isActive ? 'nav-link active' : 'nav-link'}>
          <div className="nav-icon-wrapper"><span>⚙️</span></div>
          <span className="nav-text">{t('settings')}</span>
        </NavLink>
      </div>
    </nav>
  );
}

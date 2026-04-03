import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage, LanguageCode } from '../context/LanguageContext';

export default function Settings() {
  const { user, apiFetch, logout } = useAuth();
  const { t, language, switchLanguage, LANG_OPTIONS } = useLanguage();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    reminderTime: user?.reminderTime || '20:00',
    alertEnabled: user?.alertEnabled ?? true,
    consentGiven: user?.consentGiven ?? true,
    highRiskAlerts: true, // Mocked for UI
    nightCheckins: true,  // Mocked for UI
    darkMode: true,       // Mocked for UI
  });
  const [success, setSuccess] = useState(false);

  const handleSave = async (newData: any) => {
    const updatedForm = { ...formData, ...newData };
    setFormData(updatedForm);
    setSuccess(false);
    try {
      await apiFetch('/auth/settings', {
        method: 'PUT',
        body: JSON.stringify(updatedForm)
      });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2000);
    } catch (err) {
      // Fail silently for newly added mock settings
    } finally {
      // Done
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="page settings-page">
      <div className="page-header">
        <button className="btn btn-outline btn-sm" onClick={() => navigate(-1)}>←</button>
        <h2 className="page-title" style={{ margin: 0, flex: 1, textAlign: 'center' }}>{t('settings')}</h2>
        <div style={{ width: 40 }}></div>
      </div>

      {/* Appearance */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div className="emoji-heart purple"><span>🌙</span></div>
          <div style={{ flex: 1 }}>
            <h3>{t('appearance')}</h3>
            <p className="subtitle">{t('darkMode')}</p>
          </div>
          <label className="toggle-switch">
            <input 
              type="checkbox" 
              checked={formData.darkMode} 
              onChange={e => handleSave({ darkMode: e.target.checked })}
            />
            <span className="slider"></span>
          </label>
        </div>
      </div>

      {/* Language */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div className="emoji-heart" style={{ background: 'linear-gradient(135deg, #10b981, #3b82f6)' }}><span>🌐</span></div>
          <h3>{t('language')}</h3>
        </div>
        <div className="language-grid">
          {LANG_OPTIONS.map(o => (
            <div 
              key={o.code} 
              className={`lang-card ${language === o.code ? 'active' : ''}`}
              onClick={() => switchLanguage(o.code as LanguageCode)}
            >
              {o.label}
            </div>
          ))}
        </div>
      </div>

      {/* Privacy & Consent */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div className="emoji-heart purple" style={{ opacity: 0.8 }}><span>🛡️</span></div>
          <h3>{t('privacyConsent')}</h3>
        </div>
        
        <div className="switch-group">
          <span className="switch-label">{t('privacyConsent')}</span>
          <label className="toggle-switch">
            <input 
              type="checkbox" 
              checked={formData.consentGiven} 
              onChange={e => handleSave({ consentGiven: e.target.checked })}
            />
            <span className="slider"></span>
          </label>
        </div>

        <div className="switch-group">
          <span className="switch-label">{t('highRiskAlerts')}</span>
          <label className="toggle-switch">
            <input 
              type="checkbox" 
              checked={formData.highRiskAlerts} 
              onChange={e => handleSave({ highRiskAlerts: e.target.checked })}
            />
            <span className="slider"></span>
          </label>
        </div>

        <div className="switch-group">
          <span className="switch-label">{t('nightCheckins')}</span>
          <label className="toggle-switch">
            <input 
              type="checkbox" 
              checked={formData.nightCheckins} 
              onChange={e => handleSave({ nightCheckins: e.target.checked })}
            />
            <span className="slider"></span>
          </label>
        </div>
      </div>

      <div className="card" onClick={() => {}} style={{ cursor: 'pointer' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div className="emoji-heart pink" style={{ opacity: 0.8 }}><span>🔔</span></div>
          <div style={{ flex: 1 }}>
            <h3>{t('reminders')}</h3>
            <p className="subtitle" style={{ marginBottom: 0 }}>{t('dailyNotifications')}</p>
          </div>
          <span style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>›</span>
        </div>
      </div>

      <div style={{ marginTop: '24px' }}>
        <button className="btn btn-outline btn-block" onClick={handleLogout} style={{ borderColor: 'var(--danger)', color: 'var(--danger)' }}>
          {t('logout')}
        </button>
      </div>

      {success && (
        <div className="save-success" style={{ 
          position: 'fixed', top: '20px', left: '50%', transform: 'translateX(-50%)', 
          background: 'var(--bg-card)', padding: '10px 20px', borderRadius: '12px', 
          border: '1px solid var(--success)', zIndex: 2000 
        }}>
          ✓ {t('save')}
        </div>
      )}
    </div>
  );
}

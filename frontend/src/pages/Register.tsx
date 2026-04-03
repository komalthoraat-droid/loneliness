import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage, LanguageCode } from '../context/LanguageContext';

export default function Register() {
  const { register } = useAuth();
  const { t, language, LANG_OPTIONS } = useLanguage();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    language: language as LanguageCode
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(formData.name, formData.email, formData.password, formData.language);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <span className="auth-icon">🤝</span>
          <h2>{t('register')}</h2>
          <p>Start your journey with Saathi</p>
        </div>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>{t('name')}</label>
            <input 
              type="text" 
              required 
              value={formData.name} 
              onChange={e => setFormData({...formData, name: e.target.value})}
              placeholder="John Doe"
            />
          </div>
          <div className="form-group">
            <label>{t('email')}</label>
            <input 
              type="email" 
              required 
              value={formData.email} 
              onChange={e => setFormData({...formData, email: e.target.value})}
              placeholder="name@example.com"
            />
          </div>
          <div className="form-group">
            <label>{t('password')}</label>
            <input 
              type="password" 
              required 
              value={formData.password} 
              onChange={e => setFormData({...formData, password: e.target.value})}
              placeholder="••••••••"
            />
          </div>
          <div className="form-group">
            <label>{t('language')}</label>
            <select 
              value={formData.language} 
              onChange={e => setFormData({...formData, language: e.target.value as LanguageCode})}
            >
              {LANG_OPTIONS.map(o => (
                <option key={o.code} value={o.code}>{o.flag} {o.label}</option>
              ))}
            </select>
          </div>
          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? '...' : t('register')}
          </button>
        </form>

        <div className="auth-switch">
          Already have an account? <Link to="/login">{t('login')}</Link>
        </div>
      </div>
    </div>
  );
}

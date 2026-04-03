import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

interface Suggestion {
  id: string | number;
  title: string;
  description: string;
  icon: string;
  category: string;
}

export default function Suggestions() {
  const { apiFetch } = useAuth();
  const { t } = useLanguage();
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    apiFetch('/suggestions')
      .then(data => { setSuggestions(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const categories = ['all', ...Array.from(new Set(suggestions.map(s => s.category)))];
  const filtered = activeTab === 'all' ? suggestions : suggestions.filter(s => s.category === activeTab);

  if (loading) return <div className="loading-screen"><div className="spinner"></div></div>;

  return (
    <div className="page suggestions-page">
      <h2 className="page-title">{t('smartSuggestions')}</h2>
      <p className="page-subtitle">Personalized ideas to keep you engaged and connected.</p>

      <div className="mood-tabs">
        {categories.map(cat => (
          <button 
            key={cat} 
            className={`mood-tab ${activeTab === cat ? 'active' : ''}`}
            onClick={() => setActiveTab(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="suggestions-grid">
        {filtered.map(s => (
          <div key={s.id} className="card suggestion-card">
            <span className="suggestion-icon">{s.icon}</span>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

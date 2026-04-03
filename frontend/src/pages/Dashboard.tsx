import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

interface HistoryItem {
  timestamp: string;
  score: number;
  emoji: string;
}

export default function Dashboard() {
  const { apiFetch } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [moodHistory, setMoodHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch('/emotion/history')
      .then(data => { setMoodHistory(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-screen"><div className="spinner"></div></div>;

  const moods = [
    { label: 'Great', emoji: '🤩', score: 10, color: 'pink' },
    { label: 'Happy', emoji: '😊', score: 8, color: 'purple' },
    { label: 'Okay', emoji: '😐', score: 5, color: 'blue' },
    { label: 'Sad', emoji: '😢', score: 3, color: 'blue' },
    { label: 'Lonely', emoji: '😔', score: 2, color: 'purple' },
    { label: 'Anxious', emoji: '😰', score: 1, color: 'pink' },
  ];

  return (
    <div className="page dashboard-page">
      <div className="wellness-score">
        <div className="wellness-dot"></div>
        <span>{t('wellnessScore')}: {t('wellnessGood')}</span>
      </div>

      <div className="dashboard-header" style={{ marginBottom: '24px' }}>
        <h2 className="hero-title" style={{ fontSize: '1.8rem', textAlign: 'left' }}>{t('howAreYouFeeling')}</h2>
      </div>

      <div className="card mood-chart-card" style={{ marginBottom: '24px', padding: '16px' }}>
        <h3 style={{ marginBottom: '12px', fontSize: '1.1rem' }}>{t('moodTrend')}</h3>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', height: '60px' }}>
          {moodHistory.slice(-7).map((h: HistoryItem, i: number) => (
            <div 
              key={i} 
              style={{ 
                flex: 1, 
                background: h.score > 7 ? 'var(--pink)' : h.score > 4 ? 'var(--purple)' : 'var(--blue)',
                height: `${h.score * 10}%`,
                borderRadius: '4px'
              }}
              title={`${h.emoji} - ${h.score}`}
            ></div>
          ))}
          {moodHistory.length === 0 && <p style={{ color: '#888', fontSize: '0.9rem' }}>{t('noHistoryYet') || 'No history yet. Start by checking in!'}</p>}
        </div>
      </div>

      <div className="emoji-picker" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '32px' }}>
        {moods.map(m => (
          <div key={m.label} className="card emoji-btn" style={{ padding: '24px 12px', margin: 0, border: 'none', background: 'var(--bg-card)' }} onClick={() => navigate('/checkin')}>
            <span style={{ fontSize: '2.5rem', marginBottom: '8px' }}>{m.emoji}</span>
            <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{m.label}</span>
          </div>
        ))}
      </div>

      <h2 className="section-title" style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '16px' }}>{t('suggestionsForYou')}</h2>
      
      <div className="card" style={{ padding: '24px', cursor: 'pointer' }} onClick={() => navigate('/chat')}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div className="emoji-heart purple"><span>📞</span></div>
          <h3 style={{ fontSize: '1.1rem' }}>{t('shareGoodVibe')}</h3>
        </div>
      </div>

      <div className="card" style={{ marginTop: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div className="emoji-heart purple" style={{ opacity: 0.8 }}><span>👥</span></div>
          <div>
            <h3>Emergency Contacts</h3>
            <p className="subtitle" style={{ marginBottom: 0 }}>Trusted family members for alerts</p>
          </div>
        </div>
        
        <button 
          className="btn btn-outline btn-block" 
          onClick={() => navigate('/contacts')}
          style={{ borderStyle: 'dashed', borderRadius: '16px', padding: '16px', marginTop: '12px' }}
        >
          + Add Contact
        </button>
      </div>

      {/* Spacing for bottom nav */}
      <div style={{ height: '80px' }}></div>
    </div>
  );
}

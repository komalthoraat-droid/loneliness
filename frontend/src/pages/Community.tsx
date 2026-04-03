import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

interface Event {
  _id: string;
  title: string;
  type: string;
  time: string;
  location: string;
  description: string;
}

export default function Community() {
  const { apiFetch } = useAuth();
  const { t } = useLanguage();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch('/community/events')
      .then(data => { setEvents(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-screen"><div className="spinner"></div></div>;

  return (
    <div className="page community-page">
      <h2 className="page-title">{t('communityEvents')}</h2>
      <p className="page-subtitle">Meet neighbors, join clubs, and make new friends around you.</p>

      <div className="events-grid">
        {events.map(ev => (
          <div key={ev._id} className="card event-card">
            <span className="event-type" style={{ background: ev.type === 'Online' ? '#3b82f6' : '#10b981' }}>
              {ev.type}
            </span>
            <h3>{ev.title}</h3>
            <p className="event-time">🕒 {ev.time}</p>
            <p className="event-location">📍 {ev.location}</p>
            <p className="event-desc">{ev.description}</p>
            <button className="btn btn-outline btn-sm btn-block">{t('joinNow')}</button>
          </div>
        ))}
      </div>

      <div className="card info-card" style={{ marginTop: '40px' }}>
        <h3>Connecting Seniors</h3>
        <p>Saathi partners with local community centers to host weekly meetups. Check back often for new events in your area!</p>
      </div>
    </div>
  );
}

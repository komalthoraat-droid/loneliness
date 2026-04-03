import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const CaregiverDashboard: React.FC = () => {
  const { apiFetch } = useAuth();
  const { t } = useLanguage();
  const [seniors, setSeniors] = useState<any[]>([]);
  const [selectedSenior, setSelectedSenior] = useState<any>(null);
  const [trends, setTrends] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSeniors = async () => {
      try {
        const data = await apiFetch('/caregiver/seniors');
        setSeniors(data);
        if (data.length > 0) {
          setSelectedSenior(data[0]);
        }
      } catch (err) {
        console.error('Error fetching seniors', err);
      } finally {
        setLoading(false);
      }
    };
    fetchSeniors();
  }, []);

  useEffect(() => {
    if (selectedSenior) {
      const fetchTrends = async () => {
        try {
          const data = await apiFetch(`/caregiver/trends/${selectedSenior.userId._id}`);
          setTrends(data);
        } catch (err) {
          console.error('Error fetching trends', err);
        }
      };
      fetchTrends();
    }
  }, [selectedSenior]);

  if (loading) return <div className="loading">Loading...</div>;

  const chartData = {
    labels: trends.map(e => new Date(e.timestamp).toLocaleDateString()),
    datasets: [
      {
        label: t('moodTrend'),
        data: trends.map(e => e.score),
        borderColor: '#6c47ff',
        backgroundColor: 'rgba(108, 71, 255, 0.2)',
        tension: 0.4,
      },
    ],
  };

  return (
    <div className="page caregiver-dashboard">
      <header className="dashboard-header">
        <h1>{t('caregiverDashboard') || 'Caregiver Dashboard'}</h1>
        <p>Monitoring emotional well-being of your loved ones.</p>
      </header>

      <div className="senior-selector">
        {seniors.map(s => (
          <button 
            key={s._id} 
            className={`senior-card ${selectedSenior?._id === s._id ? 'active' : ''}`}
            onClick={() => setSelectedSenior(s)}
          >
            <h3>{s.userId.name}</h3>
            <span className={`risk-badge ${s.userId.riskScore}`}>
              {t('riskLevel')}: {t(s.userId.riskScore)}
            </span>
          </button>
        ))}
      </div>

      {selectedSenior && (
        <div className="senior-details">
          <div className="chart-container card">
            <h2>{selectedSenior.userId.name}'s {t('moodTrend')}</h2>
            <Line data={chartData} />
          </div>

          <div className="action-center card">
            <h2>Recommendations</h2>
            <ul>
              {selectedSenior.userId.riskScore === 'high' && (
                <li className="alert-item high">
                  <strong>Action Required:</strong> {selectedSenior.userId.name} is showing signs of isolation. Please reach out today.
                </li>
              )}
              {selectedSenior.userId.riskScore === 'medium' && (
                <li className="alert-item medium">
                  <strong>Suggestion:</strong> Plan a video call or visit this weekend.
                </li>
              )}
              <li className="alert-item low">
                <strong>Status:</strong> Stable. Keep up the regular interactions!
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default CaregiverDashboard;

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useVoice } from '../hooks/useVoice';
import EmojiPicker from '../components/EmojiPicker';
import VoiceButton from '../components/VoiceButton';

export default function CheckIn() {
  const { apiFetch } = useAuth();
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const { isListening, transcript, startListening, stopListening, setTranscript } = useVoice(language);
  
  const [score, setScore] = useState<number | null>(null);
  const [emoji, setEmoji] = useState('');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (transcript) setNote(transcript);
  }, [transcript]);

  const handleSelectEmoji = (s: number, e: string) => {
    setScore(s);
    setEmoji(e);
  };

  const handleSubmit = async () => {
    if (score === null) return;
    setSubmitting(true);
    try {
      await apiFetch('/emotion/check-in', {
        method: 'POST',
        body: JSON.stringify({ score, emoji, note })
      });
      setDone(true);
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (err) {
      alert('Failed to save check-in');
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div className="page checkin-done">
        <div className="done-icon">🌟</div>
        <h2>{t('checkedInToday')}</h2>
        <p>Your mood has been saved. Redirecting...</p>
      </div>
    );
  }

  return (
    <div className="page checkin-page">
      <h2 className="page-title">{t('checkIn')}</h2>
      <p className="page-subtitle">{t('howFeelingToday')}</p>

      <div className="card">
        <h3>{t('selectEmoji')}</h3>
        <EmojiPicker selected={score} onSelect={handleSelectEmoji} />
      </div>

      <div className="card">
        <h3>{t('addNote')}</h3>
        <div className="checkin-note">
          <textarea 
            rows={4} 
            value={note} 
            onChange={e => setNote(e.target.value)}
            placeholder={t('typeMessage')}
          ></textarea>
        </div>
        <div className="checkin-voice">
          <VoiceButton 
            isListening={isListening} 
            onStart={startListening} 
            onStop={stopListening} 
          />
        </div>
      </div>

      <div className="form-actions">
        <button 
          className="btn btn-primary btn-lg btn-block" 
          disabled={score === null || submitting}
          onClick={handleSubmit}
        >
          {submitting ? '...' : t('submit')}
        </button>
      </div>
    </div>
  );
}

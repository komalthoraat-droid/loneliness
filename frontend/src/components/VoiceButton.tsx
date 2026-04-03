import { useLanguage } from '../context/LanguageContext';

interface VoiceButtonProps {
  isListening: boolean;
  onStart: () => void;
  onStop: () => void;
}

export default function VoiceButton({ isListening, onStart, onStop }: VoiceButtonProps) {
  const { t } = useLanguage();

  return (
    <button
      className={`voice-btn ${isListening ? 'listening' : ''}`}
      onClick={isListening ? onStop : onStart}
      title={isListening ? t('stop') : t('voiceInput')}
    >
      <span className="voice-icon">{isListening ? '⏹️' : '🎤'}</span>
      <span className="voice-label">{isListening ? t('listening') : t('voiceInput')}</span>
    </button>
  );
}

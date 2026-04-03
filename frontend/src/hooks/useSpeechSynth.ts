import { useCallback } from 'react';
import { LanguageCode } from '../context/LanguageContext';

/**
 * Text-to-Speech hook using browser SpeechSynthesis.
 */
export function useSpeechSynth(language: LanguageCode = 'en') {
  const langMap: Record<string, string> = {
    en: 'en-IN',
    hi: 'hi-IN',
    mr: 'mr-IN',
    gu: 'gu-IN',
    hinglish: 'hi-IN',
  };

  const speak = useCallback((text: string) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = langMap[language] || 'en-IN';
    utter.rate = 0.9;
    utter.pitch = 1;
    window.speechSynthesis.speak(utter);
  }, [language]);

  const stop = useCallback(() => {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  }, []);

  return { speak, stop };
}

import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useVoice } from '../hooks/useVoice';
import { useSpeechSynth } from '../hooks/useSpeechSynth';
import VoiceButton from '../components/VoiceButton';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function Chat() {
  const { apiFetch } = useAuth();
  const { t, language } = useLanguage();
  const location = useLocation();
  const { speak } = useSpeechSynth(language);
  const { isListening, transcript, startListening, stopListening, setTranscript } = useVoice(language);
  
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const mode = params.get('mode');
    
    if (mode === 'low') {
      setMessages([{ role: 'assistant', content: "I'm sorry you're feeling a bit low today. I'm here for you. Would you like to talk about what's on your mind?" }]);
    } else {
      setMessages([{ role: 'assistant', content: t('yourCompanion') }]);
    }
  }, [location.search, t]);

  useEffect(() => {
    if (transcript) setInput(transcript);
  }, [transcript]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSendMessage = async () => {
    if (!input.trim() || loading) return;
    
    const userMsg: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setTranscript('');
    setLoading(true);

    try {
      const data = await apiFetch('/chat', {
        method: 'POST',
        body: JSON.stringify({ message: input, history: messages })
      });
      const assistantMsg: Message = { role: 'assistant', content: data.reply };
      setMessages(prev => [...prev, assistantMsg]);
      speak(data.reply);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', content: "I'm sorry, I'm having trouble connecting right now." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page chat-page">
      <div className="chat-header">
        <div className="chat-avatar">🤖</div>
        <div>
          <h2>Saathi AI</h2>
          <span className="chat-status">Online • Always listening</span>
        </div>
      </div>

      <div className="chat-messages" ref={scrollRef}>
        {messages.map((m, i) => (
          <div key={i} className={`chat-bubble ${m.role}`}>
            <div className="bubble-avatar">{m.role === 'user' ? '👤' : '🤖'}</div>
            <div className="bubble-content">{m.content}</div>
          </div>
        ))}
        {loading && (
          <div className="chat-bubble assistant">
            <div className="bubble-avatar">🤖</div>
            <div className="bubble-content typing">
              <span></span><span></span><span></span>
            </div>
          </div>
        )}
      </div>

      <div className="chat-input-bar">
        <textarea 
          placeholder={t('typeMessage')}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSendMessage(); } }}
        ></textarea>
        <VoiceButton isListening={isListening} onStart={startListening} onStop={stopListening} />
        <button className="send-btn" onClick={handleSendMessage} disabled={loading || !input.trim()}>
          {t('send')}
        </button>
      </div>
    </div>
  );
}

import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, AlertTriangle, Trash2, HeartPulse } from 'lucide-react';
import { sendChatMessage } from '../utils/api';

const SESSION_ID = `session_${Date.now()}`;

const DISCLAIMER_KEYWORDS = [
  'treat', 'treatment', 'cure', 'medicine', 'medication', 'drug', 'dose', 'diagnos',
  'symptom', 'pain', 'surgery', 'prescription', 'inject', 'tablet', 'pill',
];

const needsDisclaimer = (text) =>
  DISCLAIMER_KEYWORDS.some((kw) => text.toLowerCase().includes(kw));

const SUGGESTED = [
  'What is a normal blood sugar level?',
  'How does high blood pressure affect the heart?',
  'What does a high creatinine level mean?',
  'Explain what hemoglobin does in the body.',
  'What lifestyle changes help reduce cholesterol?',
  'How does the liver filter toxins?',
];

const MessageBubble = ({ msg }) => {
  const isUser = msg.role === 'user';
  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : ''} animate-slide-up`}>
      {/* Avatar */}
      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1 ${
        isUser
          ? 'bg-ashwini-secondary/20 border border-ashwini-secondary/30'
          : 'bg-ashwini-primary/20 border border-ashwini-primary/30'
      }`}>
        {isUser
          ? <User size={14} className="text-ashwini-secondary" />
          : <HeartPulse size={14} className="text-ashwini-primary" />
        }
      </div>

      {/* Bubble */}
      <div className={`max-w-[75%] space-y-2 ${isUser ? 'items-end' : 'items-start'} flex flex-col`}>
        <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
          isUser
            ? 'bg-ashwini-secondary text-white rounded-tr-sm'
            : 'bg-ashwini-card border border-ashwini-border text-ashwini-muted rounded-tl-sm'
        }`}>
          {msg.content.split('\n').map((line, i) => (
            <p key={i} className={line === '' ? 'h-2' : ''}>{line}</p>
          ))}
        </div>

        {/* Disclaimer for AI messages */}
        {!isUser && needsDisclaimer(msg.content) && (
          <div className="flex items-start gap-1.5 px-3 py-2 bg-amber-500/10 border border-amber-500/20
                          rounded-xl text-xs text-amber-300 max-w-full">
            <AlertTriangle size={12} className="shrink-0 mt-0.5" />
            <span>Educational info only. Consult a qualified healthcare professional for diagnosis and treatment.</span>
          </div>
        )}

        <span className="text-[10px] text-ashwini-subtle px-1">
          {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </div>
  );
};

const TypingIndicator = () => (
  <div className="flex gap-3 animate-fade-in">
    <div className="w-8 h-8 rounded-full bg-ashwini-primary/20 border border-ashwini-primary/30
                    flex items-center justify-center shrink-0">
      <HeartPulse size={14} className="text-ashwini-primary" />
    </div>
    <div className="bg-ashwini-card border border-ashwini-border px-4 py-3 rounded-2xl rounded-tl-sm">
      <div className="flex gap-1.5 items-center h-5">
        {[0, 1, 2].map((i) => (
          <div key={i}
            className="w-1.5 h-1.5 bg-ashwini-primary rounded-full animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  </div>
);

const AIAssistant = () => {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Namaste! 🙏 I'm Ashwini, your AI Health Co-Pilot.\n\nI can help you understand medical reports, explain health conditions, interpret lab values, and answer general health questions.\n\nRemember: I provide educational information only — always consult a qualified doctor for diagnosis and treatment.",
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (text) => {
    const trimmed = (text || input).trim();
    if (!trimmed || loading) return;

    const userMsg = { role: 'user', content: trimmed, timestamp: Date.now() };
    const history = messages
      .filter((m) => m.role !== 'system')
      .slice(-10)
      .map(({ role, content }) => ({ role, content }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await sendChatMessage(trimmed, SESSION_ID, history);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: res.data.response, timestamp: Date.now() },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: `Sorry, I encountered an error: ${err.message}. Please try again.`,
          timestamp: Date.now(),
        },
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    setMessages([{
      role: 'assistant',
      content: "Chat cleared. How can I help you today?",
      timestamp: Date.now(),
    }]);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-var(--header-height)-3rem)] animate-fade-in">
      {/* Chat area */}
      <div className="flex-1 overflow-y-auto space-y-5 pr-1 pb-4">
        {messages.map((msg, i) => (
          <MessageBubble key={i} msg={msg} />
        ))}
        {loading && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      {messages.length <= 1 && !loading && (
        <div className="py-3">
          <p className="section-label mb-2">Suggested Questions</p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED.map((s, i) => (
              <button
                key={i}
                onClick={() => sendMessage(s)}
                className="px-3 py-1.5 bg-ashwini-surface border border-ashwini-border rounded-full
                           text-xs text-ashwini-muted hover:border-ashwini-primary hover:text-ashwini-primary
                           transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input area */}
      <div className="border-t border-ashwini-border pt-4 space-y-2">
        <div className="flex gap-3">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask Ashwini a health question… (Press Enter to send)"
            rows={2}
            className="ashwini-textarea flex-1 min-h-[56px] max-h-32 resize-none"
            disabled={loading}
          />
          <div className="flex flex-col gap-2">
            <button
              onClick={() => sendMessage()}
              disabled={!input.trim() || loading}
              className="btn-primary px-4 py-3 justify-center"
              title="Send message"
            >
              <Send size={16} />
            </button>
            <button
              onClick={clearChat}
              className="btn-secondary px-4 py-2.5 justify-center"
              title="Clear chat"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>
        <p className="text-[10px] text-ashwini-subtle text-center">
          ⚠️ Ashwini provides educational information only. Not a substitute for professional medical advice.
        </p>
      </div>
    </div>
  );
};

export default AIAssistant;

import React, { useState } from 'react';
import { Send } from 'lucide-react';
import type { LevelProps } from '../types/level';

interface Msg {
  from: 'kevin' | 'user';
  text: string;
}

const CONFUSED_REPLIES = [
  'Did you mean: "Channel" recommendations? Here are 47 true-crime documentaries!',
  'I heard "Candle"! Unfortunately StreamMax Ultra+ does not sell scented candles yet.',
  'Great question! Your subscription is set to auto-renew smoothly at $49.99/mo! 😊',
  'Beep boop! I am only a Junior Retention Bot. I literally cannot cancel anything unless you demand a HUMAN or MANAGER!',
];

export const Level15KevinBot: React.FC<LevelProps> = ({ onWin }) => {
  const [messages, setMessages] = useState<Msg[]>([
    {
      from: 'kevin',
      text: 'Hi! I’m Kevin 🤖, your Junior Retention Assistant! How can I help you enjoy StreamMax Ultra+ today?',
    },
  ]);
  const [input, setInput] = useState('');
  const [tries, setTries] = useState(0);

  const sendMessage = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const next: Msg[] = [...messages, { from: 'user', text: trimmed }];

    if (/(manager|supervisor|human|real person|agent|chad|escalate)/i.test(trimmed)) {
      setMessages([
        ...next,
        {
          from: 'kevin',
          text: '🚨 ESCALATION TRIGGERED! Fine! Transferring you to our Senior VP of Retention... RETENTION CHAD! Good luck.',
        },
      ]);
      setInput('');
      window.setTimeout(onWin, 1100);
      return;
    }

    const reply = CONFUSED_REPLIES[Math.min(tries, CONFUSED_REPLIES.length - 1)];
    setTries((t) => t + 1);
    setMessages([...next, { from: 'kevin', text: reply }]);
    setInput('');
  };

  return (
    <div className="card" style={{ maxWidth: 620, margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: '1.6rem' }}>🤖</span>
          <div>
            <strong>Kevin (Junior Retention Bot)</strong>
            <div style={{ fontSize: '0.76rem', color: '#16a34a' }}>● Online • 0% Helpful</div>
          </div>
        </div>
        <span className="badge badge-brand">Warm-Up Chat</span>
      </div>

      <div
        style={{
          height: 230,
          overflowY: 'auto',
          background: '#f8fafc',
          border: '1px solid var(--border)',
          borderRadius: 10,
          padding: 14,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          marginBottom: 12,
        }}
      >
        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              alignSelf: m.from === 'user' ? 'flex-end' : 'flex-start',
              maxWidth: '82%',
              padding: '9px 13px',
              borderRadius: 12,
              fontSize: '0.9rem',
              background: m.from === 'user' ? '#4f46e5' : '#e2e8f0',
              color: m.from === 'user' ? '#fff' : '#0f172a',
            }}
          >
            {m.text}
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
        {['Cancel my subscription', 'I want to cancel', 'Speak to a human manager!'].map((chip) => (
          <button
            key={chip}
            type="button"
            className="btn btn-ghost"
            style={{ fontSize: '0.78rem', padding: '6px 10px' }}
            onClick={() => sendMessage(chip)}
          >
            {chip}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        style={{ display: 'flex', gap: 8 }}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Message Kevin..."
          style={{
            flex: 1,
            padding: '10px 12px',
            borderRadius: 8,
            border: '1px solid var(--border)',
            fontSize: '0.92rem',
          }}
        />
        <button type="submit" className="btn btn-primary">
          <Send size={16} />
        </button>
      </form>
    </div>
  );
};

import React, { useState } from 'react';
import type { LevelProps } from '../types/level';

const TILES = [
  { id: 0, emoji: '🤬', label: 'Buffering at 99%' },
  { id: 1, emoji: '😭', label: 'Favorite show cancelled' },
  { id: 2, emoji: '😤', label: '6 unskippable ads' },
  { id: 3, emoji: '💸', label: 'Surprise $49.99 charge' },
  { id: 4, emoji: '😴', label: 'Scrolling 45 mins, watching nothing' },
  { id: 5, emoji: '🤡', label: '"Free" trial terms' },
  { id: 6, emoji: '😵‍💫', label: '480p on Fiber Wi-Fi' },
  { id: 7, emoji: '😡', label: 'Password sharing blocked' },
  { id: 8, emoji: '🫠', label: 'Hold music for 2 hours' },
];

export const Level09ParodyCaptcha: React.FC<LevelProps> = ({ onWin, onPenalty }) => {
  const [selected, setSelected] = useState<number[]>([]);

  const toggle = (id: number) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleVerify = () => {
    if (selected.length === 0) {
      onWin();
    } else {
      onPenalty(
        10,
        `You selected ${selected.length} square(s)! Look at them — nobody is happy in ANY of those!`
      );
      setSelected([]);
    }
  };

  return (
    <div className="card" style={{ maxWidth: 460, margin: '0 auto', padding: 18 }}>
      <div
        style={{
          background: '#2563eb',
          color: '#fff',
          padding: '16px 18px',
          borderRadius: 8,
          marginBottom: 12,
        }}
      >
        <div style={{ fontSize: '0.82rem', opacity: 0.9 }}>Select all squares where you are</div>
        <div style={{ fontSize: '1.35rem', fontWeight: 800 }}>HAPPY WITH STREAMMAX</div>
        <div style={{ fontSize: '0.78rem', opacity: 0.9, marginTop: 2 }}>
          If there are none, click Verify.
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 8,
          marginBottom: 14,
        }}
      >
        {TILES.map((tile) => {
          const active = selected.includes(tile.id);
          return (
            <button
              key={tile.id}
              type="button"
              onClick={() => toggle(tile.id)}
              style={{
                aspectRatio: '1 / 1',
                border: active ? '3px solid #2563eb' : '1px solid var(--border)',
                borderRadius: 8,
                background: active ? '#dbeafe' : '#f8fafc',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 6,
                gap: 4,
                transform: active ? 'scale(0.95)' : 'scale(1)',
                transition: 'transform 0.1s ease',
              }}
            >
              <span style={{ fontSize: '1.9rem' }}>{tile.emoji}</span>
              <span style={{ fontSize: '0.68rem', color: '#334155', lineHeight: 1.15, fontWeight: 600 }}>
                {tile.label}
              </span>
            </button>
          );
        })}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '0.74rem', color: '#94a3b8' }}>reRETENTION™ • Privacy • Trap</span>
        <button type="button" className="btn btn-primary" onClick={handleVerify}>
          Verify
        </button>
      </div>
    </div>
  );
};

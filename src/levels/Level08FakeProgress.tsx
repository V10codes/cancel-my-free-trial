import React, { useEffect, useRef, useState } from 'react';
import type { LevelProps } from '../types/level';

export const Level08FakeProgress: React.FC<LevelProps> = ({ onWin }) => {
  const [progress, setProgress] = useState(12);
  const [status, setStatus] = useState('Loading your cancellation form... please stay completely still.');
  const wonRef = useRef(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          if (!wonRef.current) {
            wonRef.current = true;
            window.setTimeout(onWin, 250);
          }
          return 100;
        }
        return Math.min(100, p + 3.5);
      });
    }, 200);

    let lastMove = 0;
    const handleDisrupt = (kind: string) => {
      const now = Date.now();
      if (now - lastMove < 120) return;
      lastMove = now;
      setProgress((p) => Math.max(0, p - 14));
      setStatus(
        kind === 'mouse'
          ? '⚠️ Mouse movement detected! Re-evaluating your loyalty... HANDS OFF!'
          : '⚠️ Input detected! Reversing progress... DO NOT TOUCH ANYTHING!'
      );
    };

    const onMouseMove = () => handleDisrupt('mouse');
    const onKeyDown = () => handleDisrupt('key');
    const onTouchStart = () => handleDisrupt('touch');

    // Give the player a 600ms grace period after entering the level
    const grace = window.setTimeout(() => {
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('touchstart', onTouchStart);
    }, 600);

    return () => {
      clearInterval(interval);
      clearTimeout(grace);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('touchstart', onTouchStart);
    };
  }, [onWin]);

  return (
    <div className="card" style={{ maxWidth: 580, margin: '0 auto', textAlign: 'center' }}>
      <div style={{ fontSize: '2.5rem', marginBottom: 8 }}>⏳</div>
      <h3 style={{ marginTop: 0 }}>Fetching Cancellation Paperwork...</h3>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', minHeight: 42 }}>{status}</p>

      <div
        style={{
          width: '100%',
          height: 26,
          background: '#e2e8f0',
          borderRadius: 999,
          overflow: 'hidden',
          margin: '18px 0 10px',
          border: '1px solid var(--border)',
        }}
      >
        <div
          style={{
            width: `${Math.round(progress)}%`,
            height: '100%',
            background: progress > 75 ? '#16a34a' : 'linear-gradient(90deg, #4f46e5, #7c3aed)',
            transition: 'width 0.18s linear',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontWeight: 700,
            fontSize: '0.82rem',
          }}
        >
          {Math.round(progress)}%
        </div>
      </div>

      <p style={{ fontSize: '0.78rem', color: '#94a3b8', marginBottom: 0 }}>
        Tip: Take your hand off the mouse/screen for 6 seconds.
      </p>
    </div>
  );
};

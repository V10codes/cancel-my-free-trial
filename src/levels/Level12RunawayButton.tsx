import React, { useRef, useState } from 'react';
import type { LevelProps } from '../types/level';

const MAX_DODGES = 5;

export const Level12RunawayButton: React.FC<LevelProps> = ({ onWin, onPenalty }) => {
  const arenaRef = useRef<HTMLDivElement | null>(null);
  const [dodges, setDodges] = useState(0);
  const [cancelPos, setCancelPos] = useState({ x: 68, y: 60 }); // percentages
  const [stayPos, setStayPos] = useState({ x: 25, y: 40 });

  const exhausted = dodges >= MAX_DODGES;

  const dodgeCancel = () => {
    if (exhausted) return;
    setDodges((d) => d + 1);
    const nextX = 12 + Math.random() * 68;
    const nextY = 16 + Math.random() * 64;
    setCancelPos({ x: nextX, y: nextY });
  };

  const handleArenaMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = arenaRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = ((e.clientX - rect.left) / rect.width) * 100;
    const relY = ((e.clientY - rect.top) / rect.height) * 100;
    // Giant green STAY button lazily chases the cursor
    setStayPos((prev) => ({
      x: prev.x + (relX - prev.x) * 0.12,
      y: prev.y + (relY - prev.y) * 0.12,
    }));
  };

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <h3 style={{ margin: 0 }}>Click &ldquo;Confirm Cancellation&rdquo; Below</h3>
        <span className="badge badge-brand">
          {exhausted ? '😮‍💨 Button is exhausted! Catch it!' : `Button stamina: ${MAX_DODGES - dodges}/${MAX_DODGES}`}
        </span>
      </div>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginTop: 0 }}>
        Try to click the red button without accidentally clicking the giant green Stay button.
      </p>

      <div
        ref={arenaRef}
        onMouseMove={handleArenaMove}
        style={{
          position: 'relative',
          height: 300,
          background: '#f1f5f9',
          border: '2px dashed #cbd5e1',
          borderRadius: 12,
          overflow: 'hidden',
          userSelect: 'none',
        }}
      >
        <button
          type="button"
          className="btn btn-stay"
          onClick={() => onPenalty(15, 'The Stay button ambushed you! Keep dodging!')}
          style={{
            position: 'absolute',
            left: `${stayPos.x}%`,
            top: `${stayPos.y}%`,
            transform: 'translate(-50%, -50%)',
            zIndex: 1,
            padding: '12px 18px',
            fontSize: '0.9rem',
            opacity: 0.92,
          }}
        >
          💚 STAY SUBSCRIBED!
        </button>

        <button
          type="button"
          className="btn btn-danger"
          onMouseEnter={dodgeCancel}
          onClick={() => {
            if (!exhausted) {
              dodgeCancel();
            } else {
              onWin();
            }
          }}
          style={{
            position: 'absolute',
            left: `${cancelPos.x}%`,
            top: `${cancelPos.y}%`,
            transform: 'translate(-50%, -50%)',
            transition: 'left 0.2s ease, top 0.2s ease',
            zIndex: 2,
            padding: '9px 14px',
            fontSize: '0.85rem',
          }}
        >
          {exhausted ? '😮‍💨 Okay fine... Cancel' : 'Confirm Cancellation'}
        </button>
      </div>
    </div>
  );
};

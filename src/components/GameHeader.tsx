import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX, Clock, AlertTriangle, Zap } from 'lucide-react';
import { useGameStore } from '../store/gameStore';

function formatTime(ms: number): string {
  const totalSec = Math.ceil(ms / 1000);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const GameHeader: React.FC = () => {
  const {
    phase,
    timeRemainingMs,
    timeSpeedMultiplier,
    currentLevelIndex,
    levelOrder,
    muted,
    toggleMute,
    lastPenaltyToast,
  } = useGameStore();

  const [visibleToastId, setVisibleToastId] = useState<number | null>(null);

  useEffect(() => {
    if (!lastPenaltyToast) return;
    setVisibleToastId(lastPenaltyToast.id);
    const t = window.setTimeout(() => {
      setVisibleToastId((cur) => (cur === lastPenaltyToast.id ? null : cur));
    }, 3000);
    return () => clearTimeout(t);
  }, [lastPenaltyToast]);

  const isUrgent = phase === 'playing' && timeRemainingMs < 2 * 60 * 1000;
  const totalLevels = levelOrder.length;
  const progressPct =
    phase === 'won' ? 100 : phase === 'playing' ? (currentLevelIndex / totalLevels) * 100 : 0;

  return (
    <>
      <header className="portal-header">
        <div className="portal-header-inner">
          <div className="brand-mark">
            <span style={{ fontSize: '1.35rem' }}>📺</span>
            <span>StreamMax</span>
            <span className="brand-pill">Ultra+™</span>
            <span style={{ color: '#94a3b8', fontWeight: 500, fontSize: '0.82rem' }}>
              Account Retention Portal
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {phase === 'playing' && (
              <div className={`timer-box ${isUrgent ? 'urgent timer-urgent' : ''}`}>
                <Clock size={18} />
                <span>{formatTime(timeRemainingMs)}</span>
                {timeSpeedMultiplier > 1 && (
                  <span
                    className="badge badge-warning"
                    style={{ fontSize: '0.68rem', padding: '2px 6px' }}
                    title="Timer is ticking faster!"
                  >
                    <Zap size={11} /> {timeSpeedMultiplier}x
                  </span>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={toggleMute}
              className="btn btn-ghost"
              style={{
                color: '#cbd5e1',
                borderColor: '#334155',
                padding: '7px 10px',
              }}
              aria-label={muted ? 'Unmute sounds' : 'Mute sounds'}
              title={muted ? 'Unmute sounds' : 'Mute sounds'}
            >
              {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
          </div>
        </div>

        {phase === 'playing' && (
          <div className="progress-strip">
            <span>
              Step {currentLevelIndex + 1} of {totalLevels}
              {currentLevelIndex === totalLevels - 1 ? ' — 👑 FINAL BOSS' : ''}
            </span>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
            <span>$49.99/mo auto-renews at 00:00</span>
          </div>
        )}
      </header>

      {lastPenaltyToast && visibleToastId === lastPenaltyToast.id && (
        <div className="penalty-toast" role="alert">
          <AlertTriangle size={20} style={{ flexShrink: 0 }} />
          <div>
            <div>-{lastPenaltyToast.seconds}s PENALTY!</div>
            <div style={{ fontWeight: 500, fontSize: '0.82rem', opacity: 0.95 }}>
              {lastPenaltyToast.message}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

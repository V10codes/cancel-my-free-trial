import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Copy, RotateCcw, Trophy } from 'lucide-react';
import { INITIAL_TIME_MS, useGameStore } from '../store/gameStore';

function formatClock(ms: number): string {
  const s = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, '0')}`;
}

function getRank(remainingMs: number, penalties: number): string {
  if (remainingMs > 6 * 60 * 1000 && penalties <= 1) return 'S-Tier Consumer Rights Legend';
  if (remainingMs > 4 * 60 * 1000) return 'Dark Pattern Escapist';
  if (remainingMs > 2 * 60 * 1000) return 'Certified Chad Slayer';
  return 'Barely Escaped the $49.99 Trap';
}

export const WinScreen: React.FC = () => {
  const {
    timeRemainingMs,
    penaltiesCount,
    totalPenaltySeconds,
    confirmshameCount,
    bossOnlyRun,
    resetGame,
  } = useGameStore();
  const [copied, setCopied] = useState(false);

  const startingMs = bossOnlyRun ? 3 * 60 * 1000 : INITIAL_TIME_MS;
  const timeElapsedMs = Math.max(0, startingMs - timeRemainingMs);
  const rank = getRank(timeRemainingMs, penaltiesCount);

  const shareText = [
    `📺 CANCEL MY FREE TRIAL — ESCAPED!`,
    `⏱️ Time left: ${formatClock(timeRemainingMs)} (took ${formatClock(timeElapsedMs)})`,
    `⚠️ Penalties triggered: ${penaltiesCount} (-${totalPenaltySeconds}s)`,
    `😢 Times confirmshamed: ${confirmshameCount}`,
    `🏆 Rank: ${rank}`,
    `Defeated Retention Chad & saved $49.99/mo forever!`,
  ].join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="card"
      style={{ maxWidth: 620, margin: '24px auto', textAlign: 'center', padding: '36px 28px' }}
    >
      <CheckCircle2 size={60} color="#16a34a" style={{ marginBottom: 10 }} />
      <h1 style={{ margin: '0 0 6px', fontSize: '2rem', color: '#15803d' }}>
        Cancellation Confirmed!
      </h1>
      <p style={{ margin: '0 0 22px', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
        Your StreamMax Ultra+ subscription has been terminated.{' '}
        <span style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
          (Your next billing date: Tomorrow. Just kidding — you&apos;re free!)
        </span>
      </p>

      <div
        style={{
          background: '#0f172a',
          color: '#f8fafc',
          borderRadius: 12,
          padding: '20px 22px',
          textAlign: 'left',
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
          fontSize: '0.88rem',
          marginBottom: 24,
          border: '2px dashed #334155',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, color: '#94a3b8' }}>
          <span>OFFICIAL ESCAPE RECEIPT</span>
          <span>#CANCEL-{Math.floor(100000 + (timeRemainingMs % 899999))}</span>
        </div>
        <div style={{ display: 'grid', gap: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Time Remaining:</span>
            <strong style={{ color: '#4ade80' }}>{formatClock(timeRemainingMs)}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Dark Patterns Survived:</span>
            <strong>{bossOnlyRun ? 'Boss Rush (Retention Chad)' : '15 / 15 + Retention Chad'}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Penalties Triggered:</span>
            <strong style={{ color: penaltiesCount ? '#f87171' : '#4ade80' }}>
              {penaltiesCount} (-{totalPenaltySeconds}s)
            </strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Times Confirmshamed:</span>
            <strong>{confirmshameCount}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #334155', paddingTop: 10, marginTop: 4 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Trophy size={15} color="#facc15" /> Rank:
            </span>
            <strong style={{ color: '#facc15' }}>{rank}</strong>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
        <button type="button" className="btn btn-primary" onClick={handleCopy}>
          <Copy size={16} /> {copied ? 'Copied to Clipboard!' : 'Copy Shareable Receipt'}
        </button>
        <button type="button" className="btn btn-ghost" onClick={resetGame}>
          <RotateCcw size={16} /> Play Again
        </button>
      </div>
    </motion.div>
  );
};

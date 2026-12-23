import React from 'react';
import { motion } from 'framer-motion';
import { Clock, ShieldAlert, Skull, Shuffle, Sparkles } from 'lucide-react';
import { useGameStore } from '../store/gameStore';

export const IntroScreen: React.FC = () => {
  const { startGame, startBossOnly, shuffleEnabled, setShuffleEnabled } = useGameStore();

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      className="card"
      style={{ maxWidth: 680, margin: '24px auto', textAlign: 'center', padding: '36px 28px' }}
    >
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 14 }}>
        <span className="badge badge-danger">
          <Clock size={12} /> Trial expires in 10:00
        </span>
        <span className="badge badge-brand">
          <Sparkles size={12} /> 15 Dark Patterns + 1 Boss
        </span>
      </div>

      <h1 style={{ fontSize: '2.3rem', margin: '0 0 10px', letterSpacing: '-0.03em' }}>
        Cancel My Free Trial
      </h1>

      <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', margin: '0 auto 24px', maxWidth: 520, lineHeight: 1.55 }}>
        Seven days ago you signed up for <strong>StreamMax Ultra+™</strong> to watch one show.
        Your free trial ends in <strong>10 minutes</strong>. Cancel before the timer hits zero or
        get charged <strong>$49.99/month forever</strong>.
      </p>

      <div
        style={{
          background: '#f8fafc',
          border: '1px solid var(--border)',
          borderRadius: 10,
          padding: '16px 20px',
          textAlign: 'left',
          marginBottom: 24,
          display: 'grid',
          gap: 10,
          fontSize: '0.92rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <ShieldAlert size={18} color="#dc2626" />
          <span>
            <strong>Wrong clicks cost time</strong> (-10s to -15s penalties). Read carefully!
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Clock size={18} color="#d97706" />
          <span>
            <strong>Survive 15 levels</strong> of absurd corporate dark patterns (hidden links,
            parody CAPTCHAs, hold music, guilt-tripping mascots).
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Skull size={18} color="#4f46e5" />
          <span>
            <strong>Defeat Retention Chad</strong> in the final boss fight to actually cancel.
          </span>
        </div>
      </div>

      <label
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          fontSize: '0.9rem',
          color: 'var(--text-muted)',
          marginBottom: 22,
          cursor: 'pointer',
          userSelect: 'none',
        }}
      >
        <input
          type="checkbox"
          checked={shuffleEnabled}
          onChange={(e) => setShuffleEnabled(e.target.checked)}
        />
        <Shuffle size={15} />
        Shuffle the 15 levels (replay mode)
      </label>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
        <button
          type="button"
          className="btn btn-primary"
          style={{ fontSize: '1.1rem', padding: '14px 32px', width: '100%', maxWidth: 340 }}
          onClick={() => startGame(shuffleEnabled)}
        >
          Start Cancellation Process →
        </button>

        <button
          type="button"
          className="btn-tiny-shame"
          onClick={startBossOnly}
          style={{ marginTop: 4 }}
        >
          Skip straight to Retention Chad Boss Fight (3:00 rush)
        </button>
      </div>

      <p style={{ fontSize: '0.72rem', color: '#94a3b8', marginTop: 22, marginBottom: 0 }}>
        *StreamMax Ultra+ is 100% fictional satire. No real credit card is ever charged.
      </p>
    </motion.div>
  );
};

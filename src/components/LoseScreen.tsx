import React from 'react';
import { motion } from 'framer-motion';
import { CreditCard, RotateCcw } from 'lucide-react';
import { useGameStore } from '../store/gameStore';

export const LoseScreen: React.FC = () => {
  const { currentLevelIndex, penaltiesCount, totalPenaltySeconds, resetGame, startGame, shuffleEnabled } =
    useGameStore();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="card"
      style={{ maxWidth: 600, margin: '24px auto', textAlign: 'center', padding: '36px 28px' }}
    >
      <div style={{ fontSize: '3rem', marginBottom: 6 }}>💸</div>
      <span className="badge badge-danger" style={{ marginBottom: 10 }}>
        <CreditCard size={12} /> AUTO-RENEWAL PROCESSED
      </span>
      <h1 style={{ margin: '6px 0 8px', fontSize: '1.9rem', color: '#b91c1c' }}>
        Thank You for Your Continued Loyalty!
      </h1>
      <p style={{ color: 'var(--text-muted)', margin: '0 0 22px', fontSize: '0.95rem' }}>
        Time ran out on Step {currentLevelIndex + 1} of 16. We&apos;ve automatically upgraded you to
        our <strong>Eternal Diamond Plan</strong>.
      </p>

      <div
        style={{
          background: '#fef2f2',
          border: '1px solid #fecaca',
          borderRadius: 10,
          padding: '18px 20px',
          textAlign: 'left',
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
          fontSize: '0.86rem',
          marginBottom: 24,
        }}
      >
        <div style={{ fontWeight: 700, marginBottom: 10, color: '#991b1b' }}>
          INVOICE #FOREVER-2026
        </div>
        <div style={{ display: 'grid', gap: 6 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>StreamMax Ultra+ Monthly</span>
            <span>$49.99</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Cancellation Attempt Fee</span>
            <span>$14.99</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Hold Music Licensing Fee</span>
            <span>$4.99</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Convenience Fee (for our convenience)</span>
            <span>$9.99</span>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              borderTop: '1px solid #fca5a5',
              paddingTop: 8,
              marginTop: 6,
              fontWeight: 800,
              fontSize: '1rem',
              color: '#991b1b',
            }}
          >
            <span>TOTAL CHARGED EVERY MONTH</span>
            <span>$79.96/mo</span>
          </div>
        </div>
        <div style={{ marginTop: 10, fontSize: '0.78rem', color: '#b91c1c' }}>
          Penalties triggered: {penaltiesCount} (-{totalPenaltySeconds}s lost)
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
        <button type="button" className="btn btn-primary" onClick={() => startGame(shuffleEnabled)}>
          <RotateCcw size={16} /> Try Cancelling Again
        </button>
        <button type="button" className="btn btn-ghost" onClick={resetGame}>
          Back to Start
        </button>
      </div>
    </motion.div>
  );
};

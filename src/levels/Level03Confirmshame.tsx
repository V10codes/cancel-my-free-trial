import React, { useState } from 'react';
import type { LevelProps } from '../types/level';

const STAGES = [
  {
    emoji: '🐶',
    heading: 'Wait! Are you REALLY sure you want to leave?',
    body: 'Every time someone cancels StreamMax Ultra+, a puppy loses its favorite background noise.',
    stayText: 'Keep My Subscription & Save the Puppies! ($49.99/mo)',
    shameText: 'No thanks, I hate saving money and puppies',
  },
  {
    emoji: '🛋️',
    heading: 'Think about your Friday nights...',
    body: 'Without StreamMax Ultra+, what will you even do? Talk to your family? Read a book? Terrifying.',
    stayText: 'Protect My Sanity — Keep StreamMax Ultra+!',
    shameText: 'I prefer staring at blank drywall in complete silence',
  },
  {
    emoji: '📉',
    heading: 'Final Emotional Check-In',
    body: 'Our CEO is literally looking at the churn dashboard right now and his lower lip is trembling.',
    stayText: 'Make the CEO Smile — Stay Subscribed Forever!',
    shameText: 'Yes, crush a billionaire’s fragile heart and cancel',
  },
];

export const Level03Confirmshame: React.FC<LevelProps> = ({ onWin, onPenalty }) => {
  const [stage, setStage] = useState(0);
  const current = STAGES[stage];

  const handleShameClick = () => {
    if (stage < STAGES.length - 1) {
      setStage((s) => s + 1);
    } else {
      onWin();
    }
  };

  return (
    <div className="card" style={{ maxWidth: 580, margin: '0 auto', textAlign: 'center' }}>
      <div style={{ fontSize: '3.2rem', marginBottom: 8 }}>{current.emoji}</div>
      <span className="badge badge-warning" style={{ marginBottom: 10 }}>
        Guilt Check {stage + 1} of {STAGES.length}
      </span>
      <h3 style={{ fontSize: '1.4rem', margin: '8px 0' }}>{current.heading}</h3>
      <p style={{ color: 'var(--text-muted)', marginBottom: 24, lineHeight: 1.5 }}>{current.body}</p>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
        <button
          type="button"
          className="btn btn-stay"
          style={{ width: '100%' }}
          onClick={() =>
            onPenalty(
              15,
              'You fell for the giant green Stay button! Confirmshaming works!',
              true
            )
          }
        >
          {current.stayText}
        </button>

        <button
          type="button"
          className="btn-tiny-shame"
          onClick={handleShameClick}
        >
          {current.shameText}
        </button>
      </div>
    </div>
  );
};

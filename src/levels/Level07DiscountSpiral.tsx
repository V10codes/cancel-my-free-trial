import React, { useState } from 'react';
import type { LevelProps } from '../types/level';

const OFFERS = [
  {
    badge: 'LIMITED OFFER',
    title: 'Wait! Take 10% OFF for 1 month!',
    price: '$44.99/mo',
    desc: 'Save a whopping $5.00! That is almost half a sandwich!',
    decline: 'No, $44.99 is still absurd',
  },
  {
    badge: 'VIP FLASH DEAL',
    title: 'Okay okay, 50% OFF for 3 months!',
    price: '$24.99/mo',
    desc: 'Our billing department is literally crying right now.',
    decline: 'Still no, cancel my trial',
  },
  {
    badge: 'CEO EMERGENCY OFFER',
    title: 'FINE! 90% OFF — Just $4.99/mo!',
    price: '$4.99/mo',
    desc: 'Come on, you spend more than that on snacks.',
    decline: 'Decline 90% off',
  },
  {
    badge: 'IMPOSSIBLE DEAL',
    title: '110% OFF — WE WILL PAY YOU $5/MO!',
    price: '-$5.00/mo',
    desc: 'We will literally Venmo you $5/month just to keep your user ID in our active-users slide deck for investors.',
    decline: 'Decline Free Money',
    requireTyped: 'I refuse free money',
  },
];

export const Level07DiscountSpiral: React.FC<LevelProps> = ({ onWin, onPenalty }) => {
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState('');
  const offer = OFFERS[step];

  const handleDecline = () => {
    if (offer.requireTyped) {
      if (typed.trim().toLowerCase() === offer.requireTyped.toLowerCase()) {
        onWin();
      } else {
        onPenalty(10, `You must type "${offer.requireTyped}" exactly to reject our investor metrics!`);
      }
      return;
    }
    setStep((s) => s + 1);
  };

  return (
    <div className="card" style={{ maxWidth: 580, margin: '0 auto', textAlign: 'center' }}>
      <span className="badge badge-danger" style={{ marginBottom: 10 }}>
        {offer.badge} ({step + 1}/{OFFERS.length})
      </span>
      <h3 style={{ fontSize: '1.5rem', margin: '8px 0' }}>{offer.title}</h3>
      <div style={{ fontSize: '2.2rem', fontWeight: 900, color: '#16a34a', margin: '8px 0' }}>
        {offer.price}
      </div>
      <p style={{ color: 'var(--text-muted)', marginBottom: 22 }}>{offer.desc}</p>

      <div style={{ display: 'grid', gap: 14 }}>
        <button
          type="button"
          className="btn btn-stay"
          onClick={() => onPenalty(15, 'Trap! Accepting resets your trial into a 2-year contract!')}
        >
          🎉 Claim This Incredible Deal!
        </button>

        {offer.requireTyped && (
          <div style={{ textAlign: 'left', marginTop: 6 }}>
            <label style={{ display: 'block', fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: 6 }}>
              To decline free money, type: <strong>{offer.requireTyped}</strong>
            </label>
            <input
              type="text"
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              placeholder={offer.requireTyped}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 8,
                border: '1px solid var(--border)',
                fontSize: '0.95rem',
              }}
            />
          </div>
        )}

        <button
          type="button"
          className={offer.requireTyped ? 'btn btn-danger' : 'btn-tiny-shame'}
          onClick={handleDecline}
        >
          {offer.decline}
        </button>
      </div>
    </div>
  );
};

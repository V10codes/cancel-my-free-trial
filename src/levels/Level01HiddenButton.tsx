import React, { useState } from 'react';
import type { LevelProps } from '../types/level';

const FOOTER_SPOTS = [
  'Privacy Policy',
  'Cookie Preferences',
  'Investor Relations',
  'Legal Notices',
  'Accessibility',
  'Careers (Hiring Retention Ninjas)',
];

export const Level01HiddenButton: React.FC<LevelProps> = ({ onWin, onPenalty }) => {
  const [dodges, setDodges] = useState(0);
  const [spotIndex, setSpotIndex] = useState(4);

  const handleHoverCancel = () => {
    if (dodges < 2) {
      setDodges((d) => d + 1);
      setSpotIndex((prev) => (prev + 2) % FOOTER_SPOTS.length);
    }
  };

  return (
    <div className="card">
      <div style={{ display: 'grid', gap: 16 }}>
        <div
          style={{
            background: 'linear-gradient(135deg, #312e81, #6d28d9)',
            color: '#fff',
            borderRadius: 10,
            padding: 24,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <div>
            <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', opacity: 0.85 }}>
              Your Current Plan
            </div>
            <h3 style={{ margin: '4px 0', fontSize: '1.5rem' }}>StreamMax Ultra+™ Free Trial</h3>
            <p style={{ margin: 0, fontSize: '0.9rem', opacity: 0.9 }}>
              Includes 4K HDR, Dolby Atmos, and 14,000 shows you will never watch.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-stay"
              onClick={() => onPenalty(15, 'You clicked Upgrade! Nice try, shareholder.')}
            >
              🚀 Upgrade to Ultra+ MAX ($89.99/mo)
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onPenalty(10, 'Pause only pauses for 3 hours and adds a $5 fee!')}
            >
              ⏸ Pause Membership
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
          <div style={{ padding: 14, border: '1px solid var(--border)', borderRadius: 8 }}>
            <strong>Billing Cycle</strong>
            <p style={{ margin: '6px 0 0', color: 'var(--text-muted)', fontSize: '0.86rem' }}>
              Auto-renews in minutes for $49.99/mo.
            </p>
          </div>
          <div style={{ padding: 14, border: '1px solid var(--border)', borderRadius: 8 }}>
            <strong>Payment Method</strong>
            <p style={{ margin: '6px 0 0', color: 'var(--text-muted)', fontSize: '0.86rem' }}>
              Visa ending in •••• 4242 (Cannot be removed)
            </p>
          </div>
          <div style={{ padding: 14, border: '1px solid var(--border)', borderRadius: 8 }}>
            <strong>Loyalty Perks</strong>
            <p style={{ margin: '6px 0 0', color: 'var(--text-muted)', fontSize: '0.86rem' }}>
              2% off popcorn at participating airports!
            </p>
          </div>
        </div>

        <div
          style={{
            marginTop: 28,
            paddingTop: 14,
            borderTop: '1px solid #e2e8f0',
            display: 'flex',
            flexWrap: 'wrap',
            gap: 14,
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.72rem',
            color: '#94a3b8',
          }}
        >
          {FOOTER_SPOTS.map((label, idx) => (
            <React.Fragment key={label}>
              <button
                type="button"
                onClick={() => onPenalty(10, `That was "${label}", not Cancel!`)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#94a3b8',
                  fontSize: '0.72rem',
                  padding: 2,
                }}
              >
                {label}
              </button>
              {idx === spotIndex && (
                <button
                  type="button"
                  onMouseEnter={handleHoverCancel}
                  onClick={() => {
                    if (dodges < 2) {
                      handleHoverCancel();
                    } else {
                      onWin();
                    }
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#cbd5e1',
                    fontSize: '9px',
                    padding: '2px 4px',
                    letterSpacing: '0.02em',
                  }}
                  title="Wait... is this it?"
                >
                  {dodges === 0 ? 'cancel' : dodges === 1 ? 'cancel (oops moved!)' : 'cancel (fine click me)'}
                </button>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

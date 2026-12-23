import React, { useState } from 'react';
import type { LevelProps } from '../types/level';

// Target state:
// Box 1: "Uncheck this box if you do NOT wish to NOT cancel" -> double negative = "if you wish to cancel" -> UNCHECKED (false)
// Box 2: "Check this box to opt OUT of remaining an active paying member" -> CHECKED (true)
// Box 3: "Leave unchecked to decline our automatic renewal gift ($49.99/mo)" -> UNCHECKED (false)

export const Level04DoubleNegative: React.FC<LevelProps> = ({ onWin, onPenalty }) => {
  // Intentionally starts in the WRONG pre-selected state!
  const [box1, setBox1] = useState(true);
  const [box2, setBox2] = useState(false);
  const [box3, setBox3] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!box1 && box2 && !box3) {
      onWin();
    } else {
      const mistakes: string[] = [];
      if (box1) mistakes.push('#1');
      if (!box2) mistakes.push('#2');
      if (box3) mistakes.push('#3');
      onPenalty(15, `Wrong checkbox logic on ${mistakes.join(', ')}! Read the negatives again.`);
    }
  };

  return (
    <div className="card" style={{ maxWidth: 620, margin: '0 auto' }}>
      <h3 style={{ marginTop: 0 }}>Confirm Your Subscription Preferences</h3>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        Please review our totally clear, legally binding checkboxes below before continuing.
      </p>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 14, marginTop: 18 }}>
        <label
          style={{
            display: 'flex',
            gap: 12,
            alignItems: 'flex-start',
            padding: 14,
            border: '1px solid var(--border)',
            borderRadius: 8,
            cursor: 'pointer',
            background: 'var(--surface-alt)',
          }}
        >
          <input
            type="checkbox"
            checked={box1}
            onChange={(e) => setBox1(e.target.checked)}
            style={{ marginTop: 3, width: 18, height: 18 }}
          />
          <span>
            <strong>1.</strong> Uncheck this box if you do <em>not</em> wish to <em>not</em> cancel
            your StreamMax Ultra+ membership.
          </span>
        </label>

        <label
          style={{
            display: 'flex',
            gap: 12,
            alignItems: 'flex-start',
            padding: 14,
            border: '1px solid var(--border)',
            borderRadius: 8,
            cursor: 'pointer',
            background: 'var(--surface-alt)',
          }}
        >
          <input
            type="checkbox"
            checked={box2}
            onChange={(e) => setBox2(e.target.checked)}
            style={{ marginTop: 3, width: 18, height: 18 }}
          />
          <span>
            <strong>2.</strong> Check this box to opt <em>out</em> of continuing to be billed
            $49.99/month automatically.
          </span>
        </label>

        <label
          style={{
            display: 'flex',
            gap: 12,
            alignItems: 'flex-start',
            padding: 14,
            border: '1px solid var(--border)',
            borderRadius: 8,
            cursor: 'pointer',
            background: 'var(--surface-alt)',
          }}
        >
          <input
            type="checkbox"
            checked={box3}
            onChange={(e) => setBox3(e.target.checked)}
            style={{ marginTop: 3, width: 18, height: 18 }}
          />
          <span>
            <strong>3.</strong> Leave this box unchecked to decline our exclusive &ldquo;Keep Charging
            My Card&rdquo; VIP loyalty benefit.
          </span>
        </label>

        <button type="submit" className="btn btn-primary" style={{ marginTop: 6 }}>
          Submit Crystal-Clear Preferences
        </button>
      </form>
    </div>
  );
};

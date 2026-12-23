import React, { useState } from 'react';
import type { LevelProps } from '../types/level';

const REASONS = [
  { id: 'expensive', label: 'It is too expensive ($49.99/mo)' },
  { id: 'content', label: 'Not enough good shows' },
  { id: 'ads', label: 'Too many unskippable ads' },
  { id: 'other', label: 'Other (please explain)' },
];

const SNARK: Record<string, string> = {
  expensive: 'Have you tried skipping 9 lattes a month? Declined — try another reason.',
  content: 'Impossible! We just added 4,000 AI-generated Hallmark knockoffs. Pick another reason.',
  ads: 'Ads are actually "micro-intermissions for hydration." Invalid reason!',
};

export const Level05ExitSurvey: React.FC<LevelProps> = ({ onWin, onPenalty }) => {
  const [selected, setSelected] = useState<string>('');
  const [text, setText] = useState('');
  const [autoCorrectOn, setAutoCorrectOn] = useState(true);
  const [snarkMsg, setSnarkMsg] = useState('');

  const handleTextChange = (raw: string) => {
    if (autoCorrectOn && /cancel/i.test(raw)) {
      setText(raw.replace(/cancel/gi, 'continue'));
      setSnarkMsg('✨ Helpful Auto-Correct™ fixed a typo: "cancel" → "continue"!');
      return;
    }
    setText(raw);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) {
      onPenalty(10, 'You must tell us why you are breaking our hearts!');
      return;
    }
    if (selected !== 'other') {
      setSnarkMsg(SNARK[selected]);
      onPenalty(10, SNARK[selected]);
      return;
    }
    if (text.trim().toLowerCase().includes('cancel')) {
      onWin();
    } else {
      onPenalty(10, 'Your explanation must include the word "cancel"!');
    }
  };

  return (
    <div className="card" style={{ maxWidth: 600, margin: '0 auto' }}>
      <h3 style={{ marginTop: 0 }}>Mandatory Exit Survey</h3>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        Tell us why you&apos;re leaving. To proceed, select a valid reason and type{' '}
        <strong>cancel</strong> in the box if you choose Other.
      </p>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12, marginTop: 16 }}>
        {REASONS.map((r) => (
          <label
            key={r.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '11px 14px',
              borderRadius: 8,
              border: selected === r.id ? '2px solid var(--brand)' : '1px solid var(--border)',
              cursor: 'pointer',
            }}
          >
            <input
              type="radio"
              name="reason"
              checked={selected === r.id}
              onChange={() => {
                setSelected(r.id);
                setSnarkMsg(SNARK[r.id] || '');
              }}
            />
            <span>{r.label}</span>
          </label>
        ))}

        {selected === 'other' && (
          <div style={{ display: 'grid', gap: 8, marginTop: 4 }}>
            <textarea
              rows={3}
              value={text}
              onChange={(e) => handleTextChange(e.target.value)}
              placeholder='Type "cancel" here...'
              style={{
                padding: 12,
                borderRadius: 8,
                border: '1px solid var(--border)',
                fontSize: '0.95rem',
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.78rem', color: '#64748b' }}>
                {autoCorrectOn ? '✨ StreamMax Helpful Auto-Correct™: ON' : 'Auto-Correct: OFF (rude)'}
              </span>
              <button
                type="button"
                className="btn-tiny-shame"
                onClick={() => setAutoCorrectOn((v) => !v)}
              >
                {autoCorrectOn ? 'Disable Helpful Auto-Correct™' : 'Re-enable Auto-Correct™'}
              </button>
            </div>
          </div>
        )}

        {snarkMsg && (
          <div
            style={{
              background: 'var(--warning-bg)',
              color: '#92400e',
              padding: '10px 12px',
              borderRadius: 8,
              fontSize: '0.86rem',
              fontWeight: 500,
            }}
          >
            {snarkMsg}
          </div>
        )}

        <button type="submit" className="btn btn-primary" style={{ marginTop: 4 }}>
          Submit Feedback & Continue
        </button>
      </form>
    </div>
  );
};

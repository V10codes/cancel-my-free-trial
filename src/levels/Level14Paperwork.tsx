import React, { useState } from 'react';
import type { LevelProps } from '../types/level';

export const Level14Paperwork: React.FC<LevelProps> = ({ onWin, onPenalty }) => {
  const [fax, setFax] = useState('');
  const [reason, setReason] = useState('');
  const [birthYear, setBirthYear] = useState(1900);
  const [latinName, setLatinName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: string[] = [];

    if (fax.replace(/\D/g, '').length < 7) {
      errors.push('Fax number needs at least 7 digits (e.g. 555-0199)');
    }
    if (reason.trim().length < 5 || reason !== reason.toUpperCase() || !/[A-Z]/.test(reason)) {
      errors.push('Cancellation reason must be in ALL CAPS (min 5 letters)');
    }
    if (birthYear < 1920 || birthYear > 2015) {
      errors.push('Move the Birth Year slider off 1900 (between 1920 and 2015)');
    }
    if (!/(us|a|um)$/i.test(latinName.trim()) || latinName.trim().length < 3) {
      errors.push('Mother’s Maiden Name in Latin must end in "-us", "-a", or "-um"');
    }

    if (errors.length > 0) {
      onPenalty(10, errors[0]);
      return;
    }

    onWin();
  };

  return (
    <div className="card" style={{ maxWidth: 620, margin: '0 auto' }}>
      <h3 style={{ marginTop: 0 }}>Form 1099-CANCEL (Mandatory Bureaucracy)</h3>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginTop: 4 }}>
        All fields are required by our Department of Making Things Difficult.
      </p>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 16, marginTop: 16 }}>
        <div>
          <label style={{ display: 'block', fontWeight: 600, fontSize: '0.88rem', marginBottom: 4 }}>
            1. Your Active Fax Machine Number
          </label>
          <input
            type="text"
            value={fax}
            onChange={(e) => setFax(e.target.value)}
            placeholder="e.g. 555-867-5309 (we don't check if it's real)"
            style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid var(--border)' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontWeight: 600, fontSize: '0.88rem', marginBottom: 4 }}>
            2. Reason for Leaving (MUST BE IN ALL CAPS)
          </label>
          <input
            type="text"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="TOO EXPENSIVE"
            style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid var(--border)' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontWeight: 600, fontSize: '0.88rem', marginBottom: 4 }}>
            3. Birth Year (Terrible Slider): <strong style={{ color: 'var(--brand)' }}>{birthYear}</strong>
          </label>
          <input
            type="range"
            min={1900}
            max={2026}
            value={birthYear}
            onChange={(e) => setBirthYear(Number(e.target.value))}
            style={{ width: '100%' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', color: '#94a3b8' }}>
            <span>1900 (default)</span>
            <span>2026</span>
          </div>
        </div>

        <div>
          <label style={{ display: 'block', fontWeight: 600, fontSize: '0.88rem', marginBottom: 4 }}>
            4. Mother&apos;s Maiden Name (in Classical Latin)
          </label>
          <input
            type="text"
            value={latinName}
            onChange={(e) => setLatinName(e.target.value)}
            placeholder='Hint: just add "-us", "-a", or "-um" (e.g. Smithus)'
            style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid var(--border)' }}
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Notarize &amp; Fax Form 1099-CANCEL
        </button>
      </form>
    </div>
  );
};

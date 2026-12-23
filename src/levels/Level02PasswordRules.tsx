import React, { useState } from 'react';
import { Check, X } from 'lucide-react';
import type { LevelProps } from '../types/level';

const PRIMES = ['2', '3', '5', '7', '11', '13', '17', '19', '23', '29', '31', '37', '41', '43', '47', '53', '59', '61', '67', '71', '73', '79', '83', '89', '97'];
const MOONS = ['🌑', '🌒', '🌓', '🌔', '🌕', '🌖', '🌗', '🌘', '🌙', '🌚', '🌛', '🌜', '🌝'];

interface Rule {
  id: string;
  label: string;
  check: (pw: string) => boolean;
}

const RULES: Rule[] = [
  { id: 'len', label: 'At least 8 characters long', check: (pw) => pw.length >= 8 },
  {
    id: 'prime',
    label: 'Must contain a prime number (e.g. 7, 13, 17)',
    check: (pw) => {
      const nums = pw.match(/\d+/g) || [];
      return nums.some((n) => PRIMES.includes(n) || (Number(n) > 1 && isPrime(Number(n))));
    },
  },
  {
    id: 'sorry',
    label: 'Must include the word "sorry" (for hurting our feelings)',
    check: (pw) => pw.toLowerCase().includes('sorry'),
  },
  {
    id: 'moon',
    label: 'Must include a moon phase emoji (🌙 🌕 🌑)',
    check: (pw) => MOONS.some((m) => pw.includes(m)),
  },
  {
    id: 'bang',
    label: 'Must end with an exclamation mark (!) so we know you mean it',
    check: (pw) => pw.endsWith('!'),
  },
];

function isPrime(n: number): boolean {
  if (n < 2 || n > 100000) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

export const Level02PasswordRules: React.FC<LevelProps> = ({ onWin, onPenalty }) => {
  const [pw, setPw] = useState('');
  const [unlockedCount, setUnlockedCount] = useState(1);

  const handleChange = (val: string) => {
    setPw(val);
    let nextUnlocked = unlockedCount;
    while (nextUnlocked < RULES.length && RULES[nextUnlocked - 1].check(val)) {
      nextUnlocked++;
    }
    if (nextUnlocked !== unlockedCount) setUnlockedCount(nextUnlocked);
  };

  const allMet = RULES.every((r) => r.check(pw));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (allMet) {
      onWin();
    } else {
      onPenalty(10, 'Your password failed our totally reasonable security rules!');
    }
  };

  return (
    <div className="card" style={{ maxWidth: 560, margin: '0 auto' }}>
      <h3 style={{ marginTop: 0 }}>For Your Security, Re-Verify Your Password</h3>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: 4 }}>
        We recently upgraded our password policy 3 seconds ago. Please enter a compliant password to
        continue cancelling.
      </p>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 14, marginTop: 18 }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <input
            type="text"
            value={pw}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="Type your compliant password..."
            autoFocus
            style={{
              flex: 1,
              padding: '12px 14px',
              borderRadius: 8,
              border: '1px solid var(--border)',
              fontSize: '1rem',
            }}
          />
          {unlockedCount >= 4 && (
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => handleChange(pw + '🌙')}
              title="Insert moon emoji"
            >
              + 🌙
            </button>
          )}
        </div>

        <div style={{ display: 'grid', gap: 8 }}>
          {RULES.slice(0, unlockedCount).map((rule) => {
            const ok = rule.check(pw);
            return (
              <div
                key={rule.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '9px 12px',
                  borderRadius: 8,
                  background: ok ? 'var(--success-bg)' : 'var(--danger-bg)',
                  color: ok ? '#166534' : '#991b1b',
                  fontSize: '0.88rem',
                  fontWeight: 500,
                }}
              >
                {ok ? <Check size={16} /> : <X size={16} />}
                <span>{rule.label}</span>
              </div>
            );
          })}
        </div>

        <button type="submit" className="btn btn-primary" style={{ marginTop: 6 }}>
          Verify Identity & Continue
        </button>
      </form>
    </div>
  );
};

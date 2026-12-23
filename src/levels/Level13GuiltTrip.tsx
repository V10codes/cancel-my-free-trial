import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { LevelProps } from '../types/level';

const GUILT_STEPS = [
  {
    tears: 1,
    speech: 'Hey... why are you hovering over Cancel? I thought we were best friends! 🥺',
    detail: 'Your 14-minute watch history of "Baking Failz S1E1" will be PERMANENTLY DELETED.',
    btn: 'Delete my watch history anyway',
  },
  {
    tears: 2,
    speech: 'WAIT! If you cancel, Maxy the Stream Blob loses his studio apartment! 😭',
    detail: 'Look at his tiny bindle. He only has 3 pixels left to his name.',
    btn: 'Evict Maxy and continue cancelling',
  },
  {
    tears: 3,
    speech: '*UNCONTROLLABLE SOBBING* Fine... I’ll just sit here in the dark... forever... 🌊😭🌊',
    detail: 'Are you truly heartless enough to finalize this step?',
    btn: 'Yes, my heart is made of stone (Proceed)',
  },
];

export const Level13GuiltTrip: React.FC<LevelProps> = ({ onWin, onPenalty }) => {
  const [step, setStep] = useState(0);
  const cur = GUILT_STEPS[step];

  return (
    <div className="card" style={{ maxWidth: 580, margin: '0 auto', textAlign: 'center' }}>
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 1.6 - step * 0.35 }}
        style={{ margin: '0 auto 12px', width: 130, height: 130 }}
      >
        {/* Sad Maxy SVG Mascot */}
        <svg viewBox="0 0 120 120" width="130" height="130">
          <circle cx="60" cy="64" r="44" fill="#818cf8" stroke="#4338ca" strokeWidth="4" />
          {/* Eyes */}
          <circle cx="44" cy="56" r="7" fill="#1e1b4b" />
          <circle cx="76" cy="56" r="7" fill="#1e1b4b" />
          <circle cx="42" cy="53" r="2.5" fill="#fff" />
          <circle cx="74" cy="53" r="2.5" fill="#fff" />
          {/* Sad eyebrows */}
          <line x1="34" y1="45" x2="50" y2="41" stroke="#1e1b4b" strokeWidth="3" strokeLinecap="round" />
          <line x1="86" y1="45" x2="70" y2="41" stroke="#1e1b4b" strokeWidth="3" strokeLinecap="round" />
          {/* Trembling frown */}
          <path d="M 44 84 Q 60 70 76 84" fill="none" stroke="#1e1b4b" strokeWidth="4" strokeLinecap="round" />
          {/* Escalating tear streams */}
          <rect x="40" y="63" width={4 + cur.tears * 2} height={16 + cur.tears * 12} rx="4" fill="#38bdf8" opacity="0.85" />
          <rect x="72" y="63" width={4 + cur.tears * 2} height={16 + cur.tears * 12} rx="4" fill="#38bdf8" opacity="0.85" />
        </svg>
      </motion.div>

      <div
        style={{
          background: '#eef2ff',
          borderRadius: 10,
          padding: '12px 16px',
          fontWeight: 600,
          color: '#312e81',
          marginBottom: 12,
        }}
      >
        &ldquo;{cur.speech}&rdquo;
      </div>

      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 22 }}>{cur.detail}</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center' }}>
        <button
          type="button"
          className="btn btn-stay"
          style={{ width: '100%' }}
          onClick={() => onPenalty(15, 'Maxy wiped his fake tears and charged your card!', true)}
        >
          🤗 Hug Maxy &amp; Keep My $49.99/mo Plan!
        </button>

        <button
          type="button"
          className="btn-tiny-shame"
          onClick={() => {
            if (step < GUILT_STEPS.length - 1) {
              setStep((s) => s + 1);
            } else {
              onWin();
            }
          }}
        >
          {cur.btn}
        </button>
      </div>
    </div>
  );
};

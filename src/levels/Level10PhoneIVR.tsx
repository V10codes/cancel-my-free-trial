import React, { useEffect, useState } from 'react';
import { PhoneCall } from 'lucide-react';
import type { LevelProps } from '../types/level';
import { sound } from '../utils/sound';

const MENU_SCRIPTS = [
  {
    prompt:
      '🎵 Thank you for calling StreamMax Ultra+! Your call is very unimportant to us. Press 1 to upgrade your plan. Press 2 to tip our CEO. Press 4 for "Legacy Account Matters." Press 9 to hear this again.',
    expected: '4',
  },
  {
    prompt:
      '🎵 Legacy Account Matters! Please listen carefully as our menu options have changed 4 seconds ago. Press 1 to hear our mission statement. Press 7 for "Non-Retention Inquiries." Press 9 to go back.',
    expected: '7',
  },
  {
    prompt:
      '🎵 Non-Retention Inquiries! Estimated hold time: 47 hours. To bypass the queue and confirm your cancellation request, press the POUND key (#) now!',
    expected: '#',
  },
];

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];

export const Level10PhoneIVR: React.FC<LevelProps> = ({ onWin, onPenalty, setTimeMultiplier }) => {
  const [step, setStep] = useState(0);
  const [log, setLog] = useState<string>('Connected to 1-800-NO-CANCEL (Timer running at 1.5x during hold music!)');

  useEffect(() => {
    setTimeMultiplier(1.5);
    sound.startHoldMusic();
    return () => {
      setTimeMultiplier(1);
      sound.stopHoldMusic();
    };
  }, [setTimeMultiplier]);

  const handleKey = (key: string) => {
    sound.playPhoneTone(key);
    const current = MENU_SCRIPTS[step];

    if (key === current.expected) {
      if (step === MENU_SCRIPTS.length - 1) {
        sound.stopHoldMusic();
        setTimeMultiplier(1);
        onWin();
      } else {
        setStep((s) => s + 1);
        setLog(`Pressed ${key} — transferring department...`);
      }
      return;
    }

    if (key === '9') {
      setLog('Repeating menu options from the very beginning...');
      setStep(0);
      return;
    }

    onPenalty(10, `Pressed ${key}: Invalid option! Read the phone transcript carefully.`);
  };

  return (
    <div className="card" style={{ maxWidth: 560, margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <span className="badge badge-danger">
          <PhoneCall size={12} /> ON HOLD — 1.5x CLOCK SPEED
        </span>
        <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
          Menu {step + 1} of {MENU_SCRIPTS.length}
        </span>
      </div>

      <div
        style={{
          background: '#0f172a',
          color: '#e2e8f0',
          padding: 16,
          borderRadius: 10,
          fontSize: '0.94rem',
          lineHeight: 1.55,
          marginBottom: 14,
          borderLeft: '4px solid #f59e0b',
        }}
      >
        {MENU_SCRIPTS[step].prompt}
      </div>

      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 14 }}>{log}</div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 10,
          maxWidth: 270,
          margin: '0 auto',
        }}
      >
        {KEYS.map((k) => (
          <button
            key={k}
            type="button"
            className="btn btn-ghost"
            onClick={() => handleKey(k)}
            style={{
              fontSize: '1.25rem',
              fontWeight: 800,
              padding: '14px 0',
              background: '#f8fafc',
            }}
          >
            {k}
          </button>
        ))}
      </div>
    </div>
  );
};

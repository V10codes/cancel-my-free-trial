import React, { useRef, useState } from 'react';
import type { LevelProps } from '../types/level';

const CLAUSES = [
  'Section 1: By scrolling this document, you acknowledge that StreamMax Ultra+ is the greatest streaming service in human history.',
  'Section 2: You agree to forfeit your firstborn Wi-Fi router if you speak ill of our buffering icon.',
  'Section 3: All disputes shall be resolved via rock-paper-scissors on a barge in international waters.',
  'Section 4: The word "Free" in "Free Trial" is a philosophical concept and does not imply $0.00.',
  'Section 5: Our CEO reserves the right to show up at your birthday party and pitch Ultra+ MAX.',
  'Section 6: If you scroll faster than a caffeinated legal intern, we assume you did not read this and will reset you to the top.',
  'Section 7: Cancellation requests must be submitted in triplicate via carrier pigeon or by reaching the bottom of this scroll box.',
  'Section 8: You waive the right to complain when we cancel your favorite show on a cliffhanger after Season 1.',
  'Section 9: Hold music is legally classified as "ambient jazz therapy."',
  'Section 10: Congratulations! You scrolled slowly enough to fake reading our Terms of Cancellation. Check the box below!',
];

export const Level11TermsOfService: React.FC<LevelProps> = ({ onWin, onPenalty }) => {
  const boxRef = useRef<HTMLDivElement | null>(null);
  const lastTopRef = useRef(0);
  const lastTimeRef = useRef(Date.now());
  const lockedUntilRef = useRef(0);
  const [reachedBottom, setReachedBottom] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [warning, setWarning] = useState('Scroll slowly to the bottom to prove you read every word.');

  const handleScroll = () => {
    const el = boxRef.current;
    if (!el || reachedBottom) return;

    const now = Date.now();

    // After a penalty, hold at the top until scrolling pauses, so one long flick costs one penalty
    if (now < lockedUntilRef.current) {
      if (el.scrollTop > 0) {
        lockedUntilRef.current = now + 300;
        el.scrollTop = 0;
      }
      lastTopRef.current = 0;
      lastTimeRef.current = now;
      return;
    }

    const dt = Math.max(16, now - lastTimeRef.current);
    const dy = el.scrollTop - lastTopRef.current;
    const speedPxPerSec = (dy / dt) * 1000;

    lastTopRef.current = el.scrollTop;
    lastTimeRef.current = now;

    if (dy > 0 && speedPxPerSec > 1300) {
      el.scrollTop = 0;
      lastTopRef.current = 0;
      lockedUntilRef.current = now + 300;
      setWarning('🚨 TOO FAST! You couldn’t possibly have read Section 4! Resetting to top!');
      onPenalty(5, 'Scrolled too fast through the Terms of Cancellation!');
      return;
    }

    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 16) {
      setReachedBottom(true);
      setWarning('✅ Legal compliance verified! Check the box and continue.');
    }
  };

  return (
    <div className="card" style={{ maxWidth: 640, margin: '0 auto' }}>
      <h3 style={{ marginTop: 0 }}>Updated Terms of Cancellation (v94.2)</h3>
      <p style={{ color: reachedBottom ? '#15803d' : '#b45309', fontSize: '0.88rem', fontWeight: 600 }}>
        {warning}
      </p>

      <div
        ref={boxRef}
        onScroll={handleScroll}
        style={{
          height: 220,
          overflowY: 'auto',
          border: '1px solid var(--border)',
          borderRadius: 8,
          padding: 16,
          background: '#f8fafc',
          fontSize: '0.88rem',
          lineHeight: 1.75,
          color: '#334155',
        }}
      >
        {CLAUSES.map((clause, i) => (
          <p key={i} style={{ marginTop: 0, marginBottom: 24 }}>
            {clause}
          </p>
        ))}
      </div>

      <label
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          marginTop: 16,
          opacity: reachedBottom ? 1 : 0.45,
          cursor: reachedBottom ? 'pointer' : 'not-allowed',
        }}
      >
        <input
          type="checkbox"
          disabled={!reachedBottom}
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
        />
        <span>I solemnly swear I read all 10 absurd sections at a legally approved speed.</span>
      </label>

      <button
        type="button"
        className="btn btn-primary"
        style={{ marginTop: 14, width: '100%' }}
        onClick={() => {
          if (reachedBottom && agreed) {
            onWin();
          } else {
            onPenalty(10, 'Scroll slowly to the bottom and check the agreement box first!');
          }
        }}
      >
        Accept Cancellation Terms
      </button>
    </div>
  );
};

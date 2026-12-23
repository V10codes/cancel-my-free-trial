import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, Send, Shield, Sparkles } from 'lucide-react';
import type { LevelProps } from '../types/level';
import { sound } from '../utils/sound';

interface ChatMsg {
  role: 'chad' | 'user' | 'system';
  text: string;
  damage?: number;
}

interface ChadApiResponse {
  reply: string;
  damage: number;
  concede?: boolean;
  specialMove?: 'none' | 'manager_delay' | 'fake_disconnect' | 'trap_offer';
  fallback?: boolean;
}

const MAX_TURNS = 12;
const MAX_CHARS = 280;
const CHAD_API_URL = (import.meta.env.VITE_CHAD_API_URL as string | undefined)?.trim() || '';

function evaluateScriptedChad(message: string, currentHp: number, turn: number): ChadApiResponse {
  const m = message.toLowerCase();
  let damage = 14;
  let reply = '';
  let specialMove: ChadApiResponse['specialMove'] = 'none';

  // High-impact arguments
  if (/(ftc|lawyer|sue|lawsuit|illegal|chargeback|bank|credit card|fraud|attorney|regulator|eu|gdpr|california)/i.test(m)) {
    damage = 38;
    reply =
      'Whoa whoa bro, no need to bring the FTC or your bank into this! 😅 My legal team is literally sweating through their Patagonia vests. Let’s talk this out like legends...';
  } else if (/(broke|no money|can't afford|cant afford|unemployed|bankrupt|rent|homeless|student)/i.test(m)) {
    damage = 32;
    reply =
      'Oof, respect the hustle bro. Tough economy! Still—what if I threw in 3 free screensavers and a $2 coupon? No? Tough crowd...';
  } else if (/(dark pattern|scam|trap|manipulat|guilt|waste of time|15 levels|terrible|worst|garbage)/i.test(m)) {
    damage = 30;
    reply =
      'Hey! We call it "Passionate Retention Synergy," not dark patterns! Okay fine, maybe the crying blob was a bit much...';
  } else if (/(no|cancel|stop|never|done|leave|now|immediately|process it|refuse|quit)/i.test(m)) {
    damage = 25;
    reply =
      'Bro, your determination is honestly inspiring. You’re like the David Goggins of cancelling free trials. Let me "check with my manager" real quick...';
    if (turn === 2) specialMove = 'manager_delay';
  } else if (m.length > 40) {
    damage = 22;
    reply =
      'Sheesh, hitting me with a full essay?! I didn’t even read that much in business school bro. You’re wearing my resolve down...';
  } else {
    damage = 16;
    reply =
      'Haha love the energy champ! Quick question though—have you tried watching our 4K fireplace video? Totally worth $49.99/mo, right?!';
  }

  if (turn === 3 && currentHp - damage > 0) {
    specialMove = 'trap_offer';
  } else if (turn === 4 && currentHp - damage > 0) {
    specialMove = 'fake_disconnect';
  }

  const nextHp = Math.max(0, currentHp - damage);
  if (nextHp <= 0) {
    return {
      reply:
        'Bro... stop. You broke me. 🕶️💧 I’ve never seen willpower like this in 8 years of SaaS sales. Respect. Clicking the forbidden red button for you now. Cancellation PROCESSED!',
      damage,
      concede: true,
      specialMove: 'none',
    };
  }

  return { reply, damage, concede: false, specialMove };
}

export const Level16RetentionChad: React.FC<LevelProps> = ({ onWin, onPenalty }) => {
  const [hp, setHp] = useState(100);
  const [turnsUsed, setTurnsUsed] = useState(0);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [liveAi, setLiveAi] = useState(Boolean(CHAD_API_URL));
  const [showTrapOffer, setShowTrapOffer] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: 'chad',
      text: 'YO!! What is UP legend?! 🕶️💪 Retention Chad here, Senior VP of Never Letting You Leave. Before I even LOOK at the cancel button, tell me why you’re walking away from greatness!',
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, loading]);

  const sendArgument = async (raw: string) => {
    const trimmed = raw.trim().slice(0, MAX_CHARS);
    if (!trimmed || loading || hp <= 0) return;

    sound.playClick();
    setShowTrapOffer(false);
    const nextTurn = turnsUsed + 1;
    setTurnsUsed(nextTurn);
    setInput('');

    const updatedMsgs: ChatMsg[] = [...messages, { role: 'user', text: trimmed }];
    setMessages(updatedMsgs);
    setLoading(true);

    let result: ChadApiResponse | null = null;

    if (CHAD_API_URL && liveAi) {
      try {
        const res = await fetch(CHAD_API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: trimmed,
            hp,
            turn: nextTurn,
            history: updatedMsgs
              .filter((m) => m.role !== 'system')
              .slice(-8)
              .map((m) => ({ role: m.role, text: m.text })),
          }),
        });
        if (res.ok) {
          const data = (await res.json()) as ChadApiResponse;
          if (!data.fallback && typeof data.reply === 'string') {
            result = data;
          } else {
            setLiveAi(false);
          }
        } else {
          setLiveAi(false);
        }
      } catch {
        setLiveAi(false);
      }
    }

    if (!result) {
      // Short dramatic typing delay for Scripted Chad
      await new Promise((r) => setTimeout(r, 650));
      result = evaluateScriptedChad(trimmed, hp, nextTurn);
    }

    if (result.specialMove === 'manager_delay') {
      setMessages((prev) => [
        ...prev,
        { role: 'system', text: '⏳ Chad is "checking with his manager" (sipping protein shake)...' },
      ]);
      await new Promise((r) => setTimeout(r, 1200));
    }

    if (result.specialMove === 'fake_disconnect') {
      setMessages((prev) => [
        ...prev,
        { role: 'system', text: '📡 Connection lost... Reconnecting... (Just kidding, Chad pulled the ethernet cable)' },
      ]);
      await new Promise((r) => setTimeout(r, 900));
    }

    const dmg = Math.max(0, Math.min(50, Math.round(result.damage || 0)));
    const nextHp = result.concede ? 0 : Math.max(0, hp - dmg);
    setHp(nextHp);
    setLoading(false);

    if (result.specialMove === 'trap_offer' && nextHp > 0) {
      setShowTrapOffer(true);
    }

    setMessages((prev) => [
      ...prev,
      { role: 'chad', text: result!.reply, damage: dmg },
    ]);

    if (nextHp <= 0 || result.concede) {
      window.setTimeout(onWin, 1600);
      return;
    }

    if (nextTurn >= MAX_TURNS && nextHp > 0) {
      onPenalty(30, 'Chad stalled you for 12 turns! He heals +25 HP — hit him harder!');
      setHp((h) => Math.min(100, h + 25));
      setTurnsUsed(6);
    }
  };

  return (
    <div className="card" style={{ maxWidth: 680, margin: '0 auto', border: '2px solid #4f46e5' }}>
      {/* Boss Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 14,
          flexWrap: 'wrap',
          marginBottom: 14,
          paddingBottom: 14,
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <motion.div
            animate={hp > 0 ? { rotate: [-2, 2, -2] } : { rotate: 15, opacity: 0.6 }}
            transition={{ repeat: Infinity, duration: 1.8 }}
            style={{
              width: 54,
              height: 54,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #f97316, #ef4444)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.8rem',
              boxShadow: '0 4px 14px rgba(239, 68, 68, 0.35)',
            }}
          >
            🕶️
          </motion.div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <strong style={{ fontSize: '1.15rem' }}>RETENTION CHAD</strong>
              <span className={`badge ${liveAi ? 'badge-success' : 'badge-brand'}`}>
                <Sparkles size={11} /> {liveAi ? 'LIVE AI' : 'SCRIPTED CHAD'}
              </span>
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Senior VP of Retention • Turn {turnsUsed}/{MAX_TURNS}
            </div>
          </div>
        </div>

        {/* Chad's Resolve HP Bar */}
        <div style={{ minWidth: 200, flex: '1 1 200px', maxWidth: 260 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', fontWeight: 700, marginBottom: 4 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#b91c1c' }}>
              <Shield size={13} /> CHAD&apos;S RESOLVE
            </span>
            <span>{hp} / 100 HP</span>
          </div>
          <div style={{ height: 14, background: '#fee2e2', borderRadius: 999, overflow: 'hidden', border: '1px solid #fca5a5' }}>
            <div
              style={{
                width: `${hp}%`,
                height: '100%',
                background: hp === 0 ? 'transparent' : hp > 40 ? 'linear-gradient(90deg, #dc2626, #f97316)' : '#16a34a',
                transition: 'width 0.35s ease',
              }}
            />
          </div>
        </div>
      </div>

      {/* Chat Log */}
      <div
        ref={scrollRef}
        style={{
          height: 250,
          overflowY: 'auto',
          background: '#0f172a',
          borderRadius: 10,
          padding: 14,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          marginBottom: 12,
        }}
      >
        {messages.map((m, i) => {
          if (m.role === 'system') {
            return (
              <div key={i} style={{ textAlign: 'center', fontSize: '0.78rem', color: '#facc15', fontStyle: 'italic' }}>
                {m.text}
              </div>
            );
          }
          const isUser = m.role === 'user';
          return (
            <div
              key={i}
              style={{
                alignSelf: isUser ? 'flex-end' : 'flex-start',
                maxWidth: '84%',
                padding: '10px 14px',
                borderRadius: 12,
                fontSize: '0.9rem',
                lineHeight: 1.45,
                background: isUser ? '#4f46e5' : '#1e293b',
                color: '#f8fafc',
                border: isUser ? 'none' : '1px solid #334155',
              }}
            >
              <div>{m.text}</div>
              {!isUser && typeof m.damage === 'number' && m.damage > 0 && (
                <div style={{ marginTop: 6, fontSize: '0.74rem', color: '#4ade80', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Flame size={12} /> -{m.damage} Resolve!
                </div>
              )}
            </div>
          );
        })}
        {loading && (
          <div style={{ alignSelf: 'flex-start', color: '#94a3b8', fontSize: '0.82rem' }}>
            Chad is flexing and typing...
          </div>
        )}
      </div>

      {showTrapOffer && (
        <div
          style={{
            background: '#fef3c7',
            border: '1px solid #f59e0b',
            borderRadius: 8,
            padding: '10px 14px',
            marginBottom: 12,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 10,
            flexWrap: 'wrap',
          }}
        >
          <span style={{ fontSize: '0.84rem', fontWeight: 600, color: '#92400e' }}>
            🔥 CHAD&apos;S BRO DEAL: Keep StreamMax + get a free digital sticker!
          </span>
          <button
            type="button"
            className="btn btn-stay"
            style={{ padding: '6px 12px', fontSize: '0.8rem' }}
            onClick={() => {
              setShowTrapOffer(false);
              onPenalty(15, 'You accepted Chad’s digital sticker! +15 HP to Chad!');
              setHp((h) => Math.min(100, h + 15));
            }}
          >
            Claim Free Sticker!
          </button>
        </div>
      )}

      {/* Quick argument inspiration chips */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
        {[
          'Cancel immediately or I am calling my bank for a chargeback!',
          'I am literally broke and cannot afford $49.99/mo.',
          'Your 15 dark patterns are illegal, I am reporting this to the FTC!',
        ].map((chip) => (
          <button
            key={chip}
            type="button"
            disabled={loading || hp <= 0}
            className="btn btn-ghost"
            style={{ fontSize: '0.75rem', padding: '5px 9px' }}
            onClick={() => sendArgument(chip)}
          >
            💬 {chip}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendArgument(input);
        }}
        style={{ display: 'flex', gap: 8 }}
      >
        <input
          type="text"
          maxLength={MAX_CHARS}
          disabled={loading || hp <= 0}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Break Chad’s resolve! (e.g. threaten chargeback, FTC, or stand firm...)"
          style={{
            flex: 1,
            padding: '11px 14px',
            borderRadius: 8,
            border: '1px solid var(--border)',
            fontSize: '0.94rem',
          }}
        />
        <button type="submit" disabled={loading || hp <= 0} className="btn btn-danger">
          <Send size={16} /> Send
        </button>
      </form>
      <div style={{ textAlign: 'right', fontSize: '0.72rem', color: '#94a3b8', marginTop: 4 }}>
        {input.length}/{MAX_CHARS} chars
      </div>
    </div>
  );
};

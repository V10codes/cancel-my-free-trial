import React, { useState } from 'react';
import type { LevelProps } from '../types/level';

export const Level06PricingTable: React.FC<LevelProps> = ({ onWin, onPenalty }) => {
  const [showLegacy, setShowLegacy] = useState(false);

  return (
    <div className="card">
      <h3 style={{ marginTop: 0 }}>Before You Go, Pick a Plan That Fits Your Budget!</h3>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 20 }}>
        Select your new billing tier below to update your account.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: 14,
        }}
      >
        <div
          style={{
            border: '2px solid #4f46e5',
            borderRadius: 10,
            padding: 18,
            background: '#eef2ff',
            position: 'relative',
          }}
        >
          <span className="badge badge-brand" style={{ marginBottom: 8 }}>
            MOST POPULAR
          </span>
          <h4 style={{ margin: '4px 0' }}>Ultra+ Platinum</h4>
          <div style={{ fontSize: '1.6rem', fontWeight: 800 }}>
            $49.99<span style={{ fontSize: '0.85rem', fontWeight: 500 }}>/mo</span>
          </div>
          <ul style={{ paddingLeft: 18, fontSize: '0.84rem', color: '#334155', lineHeight: 1.6 }}>
            <li>All 14,000 filler shows</li>
            <li>Priority buffering</li>
            <li>Zero guilt</li>
          </ul>
          <button
            type="button"
            className="btn btn-primary"
            style={{ width: '100%' }}
            onClick={() => onPenalty(15, 'That is literally the $49.99 plan you are trying to escape!')}
          >
            Choose Ultra+
          </button>
        </div>

        <div style={{ border: '1px solid var(--border)', borderRadius: 10, padding: 18 }}>
          <span className="badge badge-warning" style={{ marginBottom: 8 }}>
            BUDGET SAVER
          </span>
          <h4 style={{ margin: '4px 0' }}>Basic With Ads</h4>
          <div style={{ fontSize: '1.6rem', fontWeight: 800 }}>
            $24.99<span style={{ fontSize: '0.85rem', fontWeight: 500 }}>/mo</span>
          </div>
          <ul style={{ paddingLeft: 18, fontSize: '0.84rem', color: '#334155', lineHeight: 1.6 }}>
            <li>480p potato resolution</li>
            <li>12 ads per 10 minutes</li>
            <li>No pause button</li>
          </ul>
          <button
            type="button"
            className="btn btn-ghost"
            style={{ width: '100%' }}
            onClick={() => onPenalty(15, 'Still $24.99/mo! Look closer at the plans.')}
          >
            Downgrade to Basic
          </button>
        </div>

        <div style={{ border: '1px solid var(--border)', borderRadius: 10, padding: 18 }}>
          <span className="badge badge-success" style={{ marginBottom: 8 }}>
            &ldquo;FREE&rdquo; TIER
          </span>
          <h4 style={{ margin: '4px 0' }}>Free Plan*</h4>
          <div style={{ fontSize: '1.6rem', fontWeight: 800 }}>
            $12.99<span style={{ fontSize: '0.85rem', fontWeight: 500 }}>/mo</span>
          </div>
          <p style={{ fontSize: '0.72rem', color: '#64748b', marginTop: 4 }}>
            *Includes mandatory $12.99/mo Free-Tier Maintenance &amp; Oxygen Surcharge.
          </p>
          <button
            type="button"
            className="btn btn-stay"
            style={{ width: '100%', padding: '10px 14px', fontSize: '0.92rem', marginTop: 10 }}
            onClick={() => onPenalty(15, 'Gotcha! The "Free Plan" costs $12.99/mo in fine print!')}
          >
            Switch to &ldquo;Free&rdquo; Plan
          </button>
        </div>
      </div>

      <div style={{ marginTop: 22, textAlign: 'center' }}>
        <button
          type="button"
          className="btn-tiny-shame"
          onClick={() => setShowLegacy((v) => !v)}
        >
          {showLegacy ? 'Hide Discontinued Legacy Tiers ▲' : 'View Discontinued Legacy Tiers (1) ▼'}
        </button>

        {showLegacy && (
          <div
            style={{
              marginTop: 12,
              padding: 16,
              border: '1px dashed #94a3b8',
              borderRadius: 10,
              background: '#f8fafc',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 12,
              textAlign: 'left',
            }}
          >
            <div>
              <strong>Actually Cancel (Legacy $0.00/mo Plan)</strong>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                $0.00/mo • No hidden fees • Literally just cancels your trial.
              </div>
            </div>
            <button type="button" className="btn btn-danger" onClick={onWin}>
              Select $0.00 Cancel Plan
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

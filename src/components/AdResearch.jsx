import React, { useState } from 'react';
import { DollarSign, Search, ExternalLink, MousePointer, Award } from 'lucide-react';
import { generateAdResearchData } from '../utils/mockDataGenerator';

export default function AdResearch({ targetDomain }) {
  const adData = generateAdResearchData(targetDomain);

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header Banner */}
      <div className="glass-card" style={{ padding: '24px 30px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>PPC & Ad Research Toolkit</h1>
            <span className="badge badge-orange">Competitor Ads Intelligence</span>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
            Inspect Google Search Ads, PPC keywords & ad copies for domain: <strong style={{ color: 'white' }}>{adData.domain}</strong>
          </p>
        </div>
      </div>

      {/* Summary Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Est. Monthly Ad Spend</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--accent-green)', marginTop: '6px' }}>{adData.monthlyAdBudget}</div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px', display: 'block' }}>Based on CPC auction data</span>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Paid Keywords Count</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--accent-cyan)', marginTop: '6px' }}>{adData.paidKeywordsCount}</div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px', display: 'block' }}>Active Google Search campaigns</span>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Est. Paid Traffic Visits</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: '#C4B5FD', marginTop: '6px' }}>{adData.paidVisits}</div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px', display: 'block' }}>Monthly paid clicks</span>
        </div>
      </div>

      {/* Live Google Search Ad Copies Preview */}
      <div className="glass-card" style={{ padding: '24px' }}>
        <div style={{ marginBottom: '18px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Competitor Google Text Ad Copies</h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Real ad creatives active on Google Search results</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {adData.adCopies.map((ad, idx) => (
            <div
              key={idx}
              style={{
                background: '#0F172A',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-sm)',
                padding: '20px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <span style={{ background: '#F59E0B', color: '#000', fontSize: '0.65rem', fontWeight: 800, padding: '2px 6px', borderRadius: '4px' }}>
                  Sponsored / Ad
                </span>
                <span style={{ fontSize: '0.775rem', color: '#94A3B8' }}>{ad.url}</span>
              </div>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#38BDF8', cursor: 'pointer', marginBottom: '6px' }}>
                {ad.title}
              </div>
              <div style={{ fontSize: '0.875rem', color: '#CBD5E1', lineHeight: 1.5, marginBottom: '10px' }}>
                {ad.desc}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderTop: '1px dashed rgba(255,255,255,0.1)', paddingTop: '10px' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Target Paid Keyword:</span>
                <span className="badge badge-primary">"{ad.targetKw}"</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

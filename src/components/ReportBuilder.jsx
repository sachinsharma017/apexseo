import React, { useState } from 'react';
import { Download } from 'lucide-react';

export default function ReportBuilder() {
  const [clientName, setClientName] = useState('Acme Enterprise Solutions');
  const [agencyName, setAgencyName] = useState('Apex SEO Agency');
  const [includedWidgets, setIncludedWidgets] = useState({
    overview: true,
    keywords: true,
    audit: true,
    backlinks: true,
    rankTracker: true
  });

  const toggleWidget = (key) => {
    setIncludedWidgets(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const triggerDownloadPDF = () => {
    window.print();
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header Banner */}
      <div className="glass-card" style={{ padding: '24px 30px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>Branded PDF Report Builder</h1>
            <span className="badge badge-primary">Client PDF Export</span>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
            Create customized, white-labeled client SEO audit & performance reports
          </p>
        </div>

        <button className="btn btn-primary" onClick={triggerDownloadPDF}>
          <Download size={16} />
          <span>Export Client PDF Report</span>
        </button>
      </div>

      {/* Report Controls Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '20px' }}>
        
        {/* Settings Panel */}
        <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Report Configuration</h3>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
              Client Company Name
            </label>
            <input
              type="text"
              className="input-field"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              style={{ paddingLeft: '14px' }}
            />
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
              Your Agency Branding Name
            </label>
            <input
              type="text"
              className="input-field"
              value={agencyName}
              onChange={(e) => setAgencyName(e.target.value)}
              style={{ paddingLeft: '14px' }}
            />
          </div>

          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '10px' }}>
              Include Report Sections:
            </label>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { key: 'overview', label: 'Domain Overview & Traffic Trends' },
                { key: 'keywords', label: 'Top Organic Keywords Table' },
                { key: 'audit', label: 'Site Audit Health & Fixes' },
                { key: 'backlinks', label: 'Backlinks & Referring Domains' },
                { key: 'rankTracker', label: 'SERP Rank Movements' },
              ].map(w => (
                <label key={w.key} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={includedWidgets[w.key]}
                    onChange={() => toggleWidget(w.key)}
                    style={{ accentColor: 'var(--primary)', cursor: 'pointer' }}
                  />
                  <span>{w.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Live Printable PDF Document Preview */}
        <div className="glass-card" style={{ padding: '32px', background: '#090D16', border: '1px solid var(--primary)' }}>
          
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '2px solid var(--primary)',
            paddingBottom: '16px',
            marginBottom: '24px'
          }}>
            <div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'white' }}>{agencyName}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Professional SEO Audit Report</div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--accent-orange)' }}>Prepared for:</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'white' }}>{clientName}</div>
            </div>
          </div>

          {/* Section Previews */}
          {includedWidgets.overview && (
            <div style={{ marginBottom: '20px', padding: '16px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
              <h4 style={{ color: 'var(--accent-cyan)', fontSize: '0.95rem', fontWeight: 700, marginBottom: '6px' }}>
                1. Domain Traffic & Authority Overview
              </h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Authority Score: 78/100 • Estimated Organic Visits: 450.5K/mo • Backlinks: 1.2M
              </p>
            </div>
          )}

          {includedWidgets.audit && (
            <div style={{ marginBottom: '20px', padding: '16px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
              <h4 style={{ color: 'var(--accent-green)', fontSize: '0.95rem', fontWeight: 700, marginBottom: '6px' }}>
                2. Site Audit Health Score (88 / 100)
              </h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Crawled 1,420 pages • 35 errors resolved • 145 performance warnings noted
              </p>
            </div>
          )}

          {includedWidgets.keywords && (
            <div style={{ padding: '16px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
              <h4 style={{ color: '#C4B5FD', fontSize: '0.95rem', fontWeight: 700, marginBottom: '6px' }}>
                3. High-Value Ranking Keywords
              </h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Ranking #1 for 18 primary intent keywords in Google Search Top 3
              </p>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}

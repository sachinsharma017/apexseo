import React from 'react';
import { Link2, Shield, Globe, FileText, CheckCircle2, ArrowUpRight } from 'lucide-react';

export default function BacklinkAnalytics({ domainData }) {
  const { cleanDomain, authorityScore, backlinks } = domainData;

  const anchors = [
    { text: cleanDomain, count: '142.5K', pct: 32 },
    { text: `click here to visit ${cleanDomain.split('.')[0]}`, count: '85.2K', pct: 19 },
    { text: 'official website', count: '48.1K', pct: 11 },
    { text: 'best free seo tools', count: '31.0K', pct: 7 },
    { text: 'source link', count: '22.4K', pct: 5 }
  ];

  const referringDomainsList = [
    { domain: 'github.com', as: 96, backlinks: '45.2K', dofollow: true, type: 'Tech Hub' },
    { domain: 'wikipedia.org', as: 98, backlinks: '32.1K', dofollow: false, type: 'Reference' },
    { domain: 'medium.com', as: 91, backlinks: '18.4K', dofollow: true, type: 'Blog/Publication' },
    { domain: 'producthunt.com', as: 88, backlinks: '14.2K', dofollow: true, type: 'Directory' },
    { domain: 'dev.to', as: 86, backlinks: '9.8K', dofollow: true, type: 'Community' },
  ];

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header Banner */}
      <div className="glass-card" style={{ padding: '24px 30px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>Backlink Analytics</h1>
            <span className="badge badge-orange">Deep Link Intelligence</span>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
            Analyzing link profile & anchor text distribution for domain: <strong style={{ color: 'white' }}>{cleanDomain}</strong>
          </p>
        </div>
      </div>

      {/* Top 4 Backlink Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
        
        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Authority Score</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'white', marginTop: '6px' }}>{authorityScore} / 100</div>
          <span className="badge badge-green" style={{ marginTop: '8px' }}>High Trust Flow</span>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Total Backlinks</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'white', marginTop: '6px' }}>{backlinks}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--accent-green)', marginTop: '8px', display: 'flex', alignItems: 'center' }}>
            <ArrowUpRight size={14} /> +4.2% this week
          </div>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Referring Domains</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'white', marginTop: '6px' }}>48,290</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '8px' }}>From 142 Countries</div>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Dofollow Ratio</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: '#34D399', marginTop: '6px' }}>82%</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '8px' }}>18% Nofollow / Sponsored</div>
        </div>

      </div>

      {/* Dofollow Ratio Bar & Anchor Text Breakdown */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        
        {/* Link Attributes Breakdown */}
        <div className="glass-card" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '16px' }}>Link Attribute Breakdown</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px' }}>
                <span style={{ fontWeight: 600 }}>Dofollow Links (82%)</span>
                <span style={{ color: 'var(--accent-green)', fontWeight: 700 }}>Active SEO Juice</span>
              </div>
              <div style={{ height: '8px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '99px', overflow: 'hidden' }}>
                <div style={{ width: '82%', height: '100%', background: 'var(--accent-green)' }} />
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px' }}>
                <span style={{ fontWeight: 600 }}>Nofollow Links (14%)</span>
                <span style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}>No Juice Passed</span>
              </div>
              <div style={{ height: '8px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '99px', overflow: 'hidden' }}>
                <div style={{ width: '14%', height: '100%', background: 'var(--accent-cyan)' }} />
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px' }}>
                <span style={{ fontWeight: 600 }}>Sponsored / UGC Links (4%)</span>
                <span style={{ color: 'var(--accent-yellow)', fontWeight: 700 }}>Paid/Comment Links</span>
              </div>
              <div style={{ height: '8px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '99px', overflow: 'hidden' }}>
                <div style={{ width: '4%', height: '100%', background: 'var(--accent-yellow)' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Top Anchor Texts */}
        <div className="glass-card" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '16px' }}>Top Anchor Texts</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {anchors.map((anc, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                <div style={{ fontWeight: 600, color: 'white' }}>"{anc.text}"</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>{anc.count} links</span>
                  <span className="badge badge-primary">{anc.pct}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Top Referring Domains Table */}
      <div className="glass-card" style={{ padding: '24px' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px' }}>Top Referring Domains</h3>
        
        <div className="table-container">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Domain</th>
                <th>Authority Score</th>
                <th>Backlinks Count</th>
                <th>Link Type</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {referringDomainsList.map((ref, idx) => (
                <tr key={idx}>
                  <td style={{ fontWeight: 700, color: '#C4B5FD' }}>{ref.domain}</td>
                  <td>
                    <span className="badge badge-primary">{ref.as} / 100</span>
                  </td>
                  <td>{ref.backlinks}</td>
                  <td>{ref.type}</td>
                  <td>
                    {ref.dofollow ? (
                      <span className="badge badge-green">dofollow</span>
                    ) : (
                      <span className="badge badge-cyan">nofollow</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

import React, { useState } from 'react';
import { Link2, Download, ExternalLink, ShieldCheck, Plus, Check, X } from 'lucide-react';

export default function BacklinkGap() {
  const [targetDomain, setTargetDomain] = useState('mywebsite.com');
  const [compDomain, setCompDomain] = useState('competitor.com');

  const backlinkOpportunities = [
    { domain: 'techcrunch.com', as: 94, compLinks: 18, myLinks: 0, status: 'High Priority Opportunity', niche: 'Technology News' },
    { domain: 'mashable.com', as: 91, compLinks: 12, myLinks: 0, status: 'High Priority Opportunity', niche: 'Digital Culture' },
    { domain: 'forbes.com', as: 97, compLinks: 24, myLinks: 2, status: 'Weak Presence', niche: 'Business' },
    { domain: 'smashingmagazine.com', as: 88, compLinks: 8, myLinks: 0, status: 'Content Outreach Opportunity', niche: 'Web Dev & Design' },
    { domain: 'css-tricks.com', as: 86, compLinks: 15, myLinks: 0, status: 'Content Outreach Opportunity', niche: 'Web Design' },
  ];

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header Banner */}
      <div className="glass-card" style={{ padding: '24px 30px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>Backlink Gap Tool</h1>
              <span className="badge badge-primary">Link Opportunity Finder</span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              Find websites that link to your competitors but not to you
            </p>
          </div>

          <button className="btn btn-secondary btn-sm" onClick={() => window.print()}>
            <Download size={14} />
            <span>Export Link Opportunities</span>
          </button>
        </div>

        {/* Input Bar */}
        <div style={{ display: 'flex', gap: '12px', marginTop: '20px', paddingTop: '20px', borderTop: '1px solid var(--border-color)' }}>
          <input
            type="text"
            className="input-field"
            value={targetDomain}
            onChange={(e) => setTargetDomain(e.target.value)}
            placeholder="Your Domain"
            style={{ paddingLeft: '16px' }}
          />
          <input
            type="text"
            className="input-field"
            value={compDomain}
            onChange={(e) => setCompDomain(e.target.value)}
            placeholder="Competitor Domain"
            style={{ paddingLeft: '16px' }}
          />
          <button className="btn btn-primary">Find Link Gaps</button>
        </div>
      </div>

      {/* Backlink Opportunities Table */}
      <div className="glass-card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Top Untapped Referring Domains</h3>
          <span className="badge badge-green">5 Prospects Found</span>
        </div>

        <div className="table-container">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Referring Domain</th>
                <th>Authority Score</th>
                <th>Competitor Links</th>
                <th>Your Links</th>
                <th>Category</th>
                <th>Outreach Action</th>
              </tr>
            </thead>
            <tbody>
              {backlinkOpportunities.map((item, idx) => (
                <tr key={idx}>
                  <td style={{ fontWeight: 700, color: '#C4B5FD' }}>{item.domain}</td>
                  <td>
                    <span className="badge badge-primary">{item.as} / 100</span>
                  </td>
                  <td style={{ fontWeight: 700, color: 'var(--accent-orange)' }}>{item.compLinks} backlinks</td>
                  <td>
                    {item.myLinks > 0 ? (
                      <span className="badge badge-green" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Check size={12} /> {item.myLinks} Links
                      </span>
                    ) : (
                      <span className="badge badge-red" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <X size={12} /> 0 Links
                      </span>
                    )}
                  </td>
                  <td>{item.niche}</td>
                  <td>
                    <button className="btn btn-secondary btn-sm" style={{ fontSize: '0.75rem' }}>
                      Start Guest Pitch
                    </button>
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

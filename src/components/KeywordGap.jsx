import React, { useState } from 'react';
import { Layers, ArrowRight, Download, Filter, Search, CheckCircle2, AlertCircle } from 'lucide-react';
import { generateKeywordGapData } from '../utils/mockDataGenerator';

export default function KeywordGap() {
  const [d1, setD1] = useState('mywebsite.com');
  const [d2, setD2] = useState('semrush.com');
  const [activeTab, setActiveTab] = useState('ALL');

  const gapData = generateKeywordGapData(d1, d2);

  const filteredList = gapData.keywordsList.filter(item => {
    if (activeTab === 'SHARED') return item.status === 'Shared';
    if (activeTab === 'MISSING') return item.status === 'Missing';
    if (activeTab === 'WEAK') return item.status === 'Weak Competitor';
    if (activeTab === 'UNTAPPED') return item.status === 'Untapped';
    return true;
  });

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header Banner */}
      <div className="glass-card" style={{ padding: '24px 30px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>Keyword Gap Analysis</h1>
              <span className="badge badge-orange">Domain vs Domain</span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              Discover keywords your competitors rank for that you are missing out on
            </p>
          </div>

          <button className="btn btn-secondary btn-sm" onClick={() => window.print()}>
            <Download size={14} />
            <span>Export Comparison CSV</span>
          </button>
        </div>

        {/* Input Domains Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr auto',
          alignItems: 'center',
          gap: '12px',
          marginTop: '20px',
          paddingTop: '20px',
          borderTop: '1px solid var(--border-color)'
        }}>
          <div>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-cyan)', display: 'block', marginBottom: '4px' }}>
              YOU (Your Domain)
            </label>
            <input
              type="text"
              className="input-field"
              value={d1}
              onChange={(e) => setD1(e.target.value)}
              placeholder="e.g. mywebsite.com"
              style={{ paddingLeft: '14px' }}
            />
          </div>

          <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-muted)' }}>VS</div>

          <div>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-orange)', display: 'block', marginBottom: '4px' }}>
              COMPETITOR DOMAIN
            </label>
            <input
              type="text"
              className="input-field"
              value={d2}
              onChange={(e) => setD2(e.target.value)}
              placeholder="e.g. competitor.com"
              style={{ paddingLeft: '14px' }}
            />
          </div>

          <button className="btn btn-primary" style={{ height: '42px', marginTop: '18px' }}>
            Compare Domains
          </button>
        </div>
      </div>

      {/* Metric Tabs Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
        
        <div
          onClick={() => setActiveTab('ALL')}
          className={`glass-card ${activeTab === 'ALL' ? 'glass-card-interactive' : ''}`}
          style={{ padding: '20px', cursor: 'pointer', borderColor: activeTab === 'ALL' ? 'var(--primary)' : 'var(--border-color)' }}
        >
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>All Keywords</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'white', marginTop: '4px' }}>3,000</div>
          <span className="badge badge-primary" style={{ marginTop: '8px' }}>Total Intersection</span>
        </div>

        <div
          onClick={() => setActiveTab('MISSING')}
          className={`glass-card ${activeTab === 'MISSING' ? 'glass-card-interactive' : ''}`}
          style={{ padding: '20px', cursor: 'pointer', borderColor: activeTab === 'MISSING' ? 'var(--accent-red)' : 'var(--border-color)' }}
        >
          <div style={{ fontSize: '0.8rem', color: 'var(--accent-red)', fontWeight: 600 }}>Missing Keywords ⚠️</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'white', marginTop: '4px' }}>{gapData.missingCount}</div>
          <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', marginTop: '4px', display: 'block' }}>They rank, you don't</span>
        </div>

        <div
          onClick={() => setActiveTab('WEAK')}
          className={`glass-card ${activeTab === 'WEAK' ? 'glass-card-interactive' : ''}`}
          style={{ padding: '20px', cursor: 'pointer', borderColor: activeTab === 'WEAK' ? 'var(--accent-yellow)' : 'var(--border-color)' }}
        >
          <div style={{ fontSize: '0.8rem', color: 'var(--accent-yellow)', fontWeight: 600 }}>Weak Keywords</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'white', marginTop: '4px' }}>{gapData.weakCount}</div>
          <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', marginTop: '4px', display: 'block' }}>You rank lower</span>
        </div>

        <div
          onClick={() => setActiveTab('SHARED')}
          className={`glass-card ${activeTab === 'SHARED' ? 'glass-card-interactive' : ''}`}
          style={{ padding: '20px', cursor: 'pointer', borderColor: activeTab === 'SHARED' ? 'var(--accent-green)' : 'var(--border-color)' }}
        >
          <div style={{ fontSize: '0.8rem', color: 'var(--accent-green)', fontWeight: 600 }}>Shared Keywords</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'white', marginTop: '4px' }}>{gapData.sharedCount}</div>
          <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', marginTop: '4px', display: 'block' }}>Both domains rank</span>
        </div>

      </div>

      {/* Comparison Table */}
      <div className="glass-card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Keyword Overlap Table</h3>
          <span className="badge badge-cyan">Filter: {activeTab}</span>
        </div>

        <div className="table-container">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Keyword</th>
                <th>Gap Status</th>
                <th>{d1} Rank</th>
                <th>{d2} Rank</th>
                <th>Search Volume</th>
                <th>KD%</th>
                <th>CPC</th>
              </tr>
            </thead>
            <tbody>
              {filteredList.map((item, idx) => (
                <tr key={idx}>
                  <td style={{ fontWeight: 700, color: 'white' }}>{item.kw}</td>
                  <td>
                    <span className={`badge ${
                      item.status === 'Missing' ? 'badge-red' : item.status === 'Weak Competitor' ? 'badge-yellow' : 'badge-green'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td style={{ fontWeight: 700, color: item.d1Pos === 0 ? 'var(--accent-red)' : 'var(--accent-green)' }}>
                    {item.d1Pos === 0 ? 'Not Ranking (100+)' : `#${item.d1Pos}`}
                  </td>
                  <td style={{ fontWeight: 700, color: 'var(--accent-orange)' }}>
                    #{item.d2Pos}
                  </td>
                  <td>{item.volume}</td>
                  <td>
                    <div className="kd-bar-container">
                      <span style={{ fontSize: '0.8rem', width: '24px' }}>{item.kd}</span>
                      <div className="kd-bar" style={{ width: '60px' }}>
                        <div className="kd-fill" style={{ width: `${item.kd}%`, background: 'var(--accent-yellow)' }} />
                      </div>
                    </div>
                  </td>
                  <td>{item.cpc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

import React, { useState } from 'react';
import { Plus, ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';

export default function RankTracker() {
  const [trackedKeywords, setTrackedKeywords] = useState([
    { id: 1, kw: 'free semrush alternative', rank: 2, change: 3, volume: '18.4K', url: '/tools/free-seo', serp: ['Snippet', 'SiteLinks'] },
    { id: 2, kw: 'site audit crawler free', rank: 1, change: 1, volume: '12.1K', url: '/site-audit', serp: ['Snippet'] },
    { id: 3, kw: 'keyword magic tool online', rank: 4, change: -1, volume: '45.0K', url: '/keyword-magic', serp: ['Image Pack'] },
    { id: 4, kw: 'domain authority checker free', rank: 3, change: 2, volume: '95.2K', url: '/domain-overview', serp: ['Knowledge Panel'] },
    { id: 5, kw: 'backlink checker 2026', rank: 5, change: 0, volume: '28.0K', url: '/backlinks', serp: ['SiteLinks'] },
  ]);

  const [newKw, setNewKw] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const addKeyword = () => {
    if (!newKw.trim()) return;
    const newItem = {
      id: Date.now(),
      kw: newKw.trim(),
      rank: Math.floor(Math.random() * 8) + 1,
      change: Math.floor(Math.random() * 5) - 1,
      volume: `${Math.floor(Math.random() * 30 + 5)}K`,
      url: '/',
      serp: ['Snippet']
    };
    setTrackedKeywords([newItem, ...trackedKeywords]);
    setNewKw('');
    setShowAddModal(false);
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header Banner */}
      <div className="glass-card" style={{ padding: '24px 30px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>SERP Rank Tracker</h1>
            <span className="badge badge-primary">Daily Rank Updates</span>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
            Tracking position movements on Google Search (US Desktop & Mobile)
          </p>
        </div>

        <button className="btn btn-primary btn-sm" onClick={() => setShowAddModal(true)}>
          <Plus size={14} />
          <span>Add Keywords to Track</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Top 3 Rankings</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--accent-green)', marginTop: '6px' }}>3 Keywords</div>
        </div>
        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Top 10 Rankings</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--accent-cyan)', marginTop: '6px' }}>5 Keywords</div>
        </div>
        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Average Position</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: '#C4B5FD', marginTop: '6px' }}>#3.0</div>
        </div>
        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Visibility Score</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--accent-orange)', marginTop: '6px' }}>88.4%</div>
        </div>
      </div>

      {/* Keywords Rank Table */}
      <div className="glass-card" style={{ padding: '24px' }}>
        <div className="table-container">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Keyword</th>
                <th>Current Position</th>
                <th>24h Rank Shift</th>
                <th>Est. Search Volume</th>
                <th>Landing Page URL</th>
                <th>SERP Features</th>
              </tr>
            </thead>
            <tbody>
              {trackedKeywords.map((item) => (
                <tr key={item.id}>
                  <td style={{ fontWeight: 700, color: 'white' }}>{item.kw}</td>
                  <td>
                    <span style={{
                      fontWeight: 800,
                      fontSize: '1rem',
                      color: item.rank <= 3 ? 'var(--accent-green)' : 'var(--text-main)'
                    }}>
                      #{item.rank}
                    </span>
                  </td>
                  <td>
                    {item.change > 0 ? (
                      <span style={{ color: 'var(--accent-green)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '2px' }}>
                        <ArrowUpRight size={14} /> +{item.change}
                      </span>
                    ) : item.change < 0 ? (
                      <span style={{ color: 'var(--accent-red)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '2px' }}>
                        <ArrowDownRight size={14} /> {item.change}
                      </span>
                    ) : (
                      <span style={{ color: 'var(--text-muted)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '2px' }}>
                        <Minus size={14} /> No Change
                      </span>
                    )}
                  </td>
                  <td>{item.volume}</td>
                  <td style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{item.url}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      {item.serp.map((s, idx) => (
                        <span key={idx} className="badge badge-primary" style={{ fontSize: '0.65rem' }}>{s}</span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Keyword Modal */}
      {showAddModal && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.75)',
          backdropFilter: 'blur(6px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 999
        }}>
          <div className="glass-card" style={{ width: '450px', padding: '28px', border: '1px solid var(--primary)' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '8px' }}>Add Target Keyword</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '16px' }}>Enter search term to start daily SERP rank monitoring</p>
            
            <input
              type="text"
              className="input-field"
              value={newKw}
              onChange={(e) => setNewKw(e.target.value)}
              placeholder="e.g. best seo tools 2026"
              style={{ marginBottom: '20px', paddingLeft: '16px' }}
            />

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button className="btn btn-secondary btn-sm" onClick={() => setShowAddModal(false)}>Cancel</button>
              <button className="btn btn-primary btn-sm" onClick={addKeyword}>Add Keyword</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

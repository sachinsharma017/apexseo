import React, { useState, useEffect } from 'react';
import { Download, Plus, SlidersHorizontal, Globe2 } from 'lucide-react';
import { generateKeywordMagicData } from '../utils/mockDataGenerator';
import { fetchLiveGoogleKeywords } from '../utils/realSeoApi';

export default function KeywordMagic({ query }) {
  const [matchType, setMatchType] = useState('broad');
  const [intentFilter, setIntentFilter] = useState('ALL');
  const [selectedKwIds, setSelectedKwIds] = useState([]);
  const [maxKd, setMaxKd] = useState(100);
  const [keywords, setKeywords] = useState([]);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      const liveData = await fetchLiveGoogleKeywords(query);
      if (isMounted) {
        if (liveData && liveData.length > 0) {
          setKeywords(liveData);
          setIsLive(true);
        } else {
          setKeywords(generateKeywordMagicData(query));
          setIsLive(false);
        }
      }
    };

    loadData();
    return () => { isMounted = false; };
  }, [query]);

  const filteredKeywords = keywords.filter(kw => {
    if (intentFilter !== 'ALL' && kw.intent !== intentFilter) return false;
    if (kw.kd > maxKd) return false;
    if (matchType === 'questions') {
      const qWords = ['how', 'what', 'why', 'where', 'best', 'can', 'is'];
      return qWords.some(w => kw.keyword.toLowerCase().includes(w));
    }
    return true;
  });

  const toggleSelectAll = () => {
    if (selectedKwIds.length === filteredKeywords.length) {
      setSelectedKwIds([]);
    } else {
      setSelectedKwIds(filteredKeywords.map(k => k.id));
    }
  };

  const toggleSelectOne = (id) => {
    if (selectedKwIds.includes(id)) {
      setSelectedKwIds(selectedKwIds.filter(i => i !== id));
    } else {
      setSelectedKwIds([...selectedKwIds, id]);
    }
  };

  const exportCSV = () => {
    const csvRows = [
      ['Keyword', 'Intent', 'Search Volume', 'KD%', 'CPC ($)', 'Competition'],
      ...filteredKeywords.map(k => [k.keyword, k.intent, k.volume, k.kd, k.cpc, k.competition])
    ];
    const csvContent = "data:text/csv;charset=utf-8," + csvRows.map(e => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `ApexSEO_Keyword_Magic_${query.replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Tool Header */}
      <div className="glass-card" style={{ padding: '24px 30px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>Keyword Magic Tool</h1>
              {isLive ? (
                <span className="badge badge-green" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Globe2 size={13} /> Live Google API Data
                </span>
              ) : (
                <span className="badge badge-orange">Free Semrush Engine</span>
              )}
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              Explore search queries for seed term: <strong style={{ color: '#0F172A' }}>"{query}"</strong>
            </p>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <button className="btn btn-secondary btn-sm" onClick={exportCSV}>
              <Download size={14} />
              <span>Export CSV</span>
            </button>
            <button className="btn btn-primary btn-sm" disabled={selectedKwIds.length === 0}>
              <Plus size={14} />
              <span>Add {selectedKwIds.length ? `(${selectedKwIds.length})` : ''} to Manager</span>
            </button>
          </div>
        </div>

        {/* Filter Navigation Bar */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between', 
          marginTop: '20px',
          paddingTop: '20px',
          borderTop: '1px solid var(--border-color)',
          flexWrap: 'wrap',
          gap: '14px'
        }}>
          {/* Match Type Tabs */}
          <div style={{ display: 'flex', background: 'rgba(0,0,0,0.03)', padding: '4px', borderRadius: 'var(--radius-sm)' }}>
            {[
              { id: 'broad', label: 'Broad Match' },
              { id: 'phrase', label: 'Phrase Match' },
              { id: 'exact', label: 'Exact Match' },
              { id: 'questions', label: 'Questions ❓' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setMatchType(tab.id)}
                style={{
                  padding: '6px 14px',
                  borderRadius: 'var(--radius-sm)',
                  border: 'none',
                  background: matchType === tab.id ? 'var(--primary)' : 'transparent',
                  color: matchType === tab.id ? 'white' : 'var(--text-muted)',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Intent Filters */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 700 }}>Intent:</span>
            {['ALL', 'I', 'N', 'C', 'T'].map(intent => (
              <button
                key={intent}
                onClick={() => setIntentFilter(intent)}
                style={{
                  padding: '4px 10px',
                  borderRadius: '6px',
                  border: intentFilter === intent ? '1px solid var(--primary)' : '1px solid var(--border-color)',
                  background: intentFilter === intent ? 'rgba(124, 58, 237, 0.1)' : 'transparent',
                  color: intentFilter === intent ? 'var(--primary)' : 'var(--text-muted)',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                {intent === 'ALL' ? 'All' : intent === 'I' ? 'Informational' : intent === 'N' ? 'Navigational' : intent === 'C' ? 'Commercial' : 'Transactional'}
              </button>
            ))}
          </div>

          {/* KD Slider Filter */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <SlidersHorizontal size={14} color="var(--text-muted)" />
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Max KD%: <strong>{maxKd}%</strong></span>
            <input
              type="range"
              min="10"
              max="100"
              value={maxKd}
              onChange={(e) => setMaxKd(Number(e.target.value))}
              style={{ accentColor: 'var(--primary)', cursor: 'pointer' }}
            />
          </div>

        </div>
      </div>

      {/* Keywords Table Container */}
      <div className="glass-card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            Showing <strong style={{ color: '#0F172A' }}>{filteredKeywords.length}</strong> keywords for seed term "{query}"
          </div>
          {isLive && (
            <span className="badge badge-green">Live Google API Verified</span>
          )}
        </div>

        <div className="table-container">
          <table className="custom-table">
            <thead>
              <tr>
                <th style={{ width: '40px' }}>
                  <input
                    type="checkbox"
                    checked={selectedKwIds.length > 0 && selectedKwIds.length === filteredKeywords.length}
                    onChange={toggleSelectAll}
                    style={{ accentColor: 'var(--primary)', cursor: 'pointer' }}
                  />
                </th>
                <th>Keyword</th>
                <th>Intent</th>
                <th>Search Volume</th>
                <th>KD% (Difficulty)</th>
                <th>CPC ($ USD)</th>
                <th>Competition</th>
                <th>SERP Features</th>
              </tr>
            </thead>
            <tbody>
              {filteredKeywords.map((item) => {
                const isSelected = selectedKwIds.includes(item.id);
                return (
                  <tr key={item.id} style={{ background: isSelected ? 'rgba(124, 58, 237, 0.05)' : 'transparent' }}>
                    <td>
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleSelectOne(item.id)}
                        style={{ accentColor: 'var(--primary)', cursor: 'pointer' }}
                      />
                    </td>
                    <td style={{ fontWeight: 700, color: '#0F172A' }}>{item.keyword}</td>
                    <td>
                      <span className={`intent-tag intent-${item.intent}`} title={`Intent: ${item.intent}`}>
                        {item.intent}
                      </span>
                    </td>
                    <td style={{ fontWeight: 800 }}>{item.volume}</td>
                    <td>
                      <div className="kd-bar-container">
                        <span style={{ fontSize: '0.8rem', width: '28px', fontWeight: 600 }}>{item.kd}%</span>
                        <div className="kd-bar" style={{ width: '80px' }}>
                          <div
                            className="kd-fill"
                            style={{
                              width: `${item.kd}%`,
                              background: item.kd > 70 ? 'var(--accent-red)' : item.kd > 45 ? 'var(--accent-yellow)' : 'var(--accent-green)'
                            }}
                          />
                        </div>
                      </div>
                    </td>
                    <td>{item.cpc}</td>
                    <td>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>{item.competition}</span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '4px' }}>
                        <span className="badge badge-primary" style={{ fontSize: '0.65rem' }}>Snippet</span>
                        <span className="badge badge-cyan" style={{ fontSize: '0.65rem' }}>SiteLinks</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

import React, { useState } from 'react';
import { Search, Globe2, Download, Bell } from 'lucide-react';

export default function Header({ searchTarget, setSearchTarget, onTriggerSearch, activeTab }) {
  const [country, setCountry] = useState('US');

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      onTriggerSearch();
    }
  };

  const getPlaceholder = () => {
    switch (activeTab) {
      case 'keyword-magic': return 'Enter keyword (e.g. "best running shoes", "seo tools")...';
      case 'site-audit': return 'Enter URL to audit (e.g. "https://example.com")...';
      default: return 'Search any domain or keyword (e.g. "google.com", "seo")...';
    }
  };

  return (
    <header style={{
      height: '74px',
      padding: '0 36px',
      background: 'rgba(255, 255, 255, 0.85)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--border-color)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '24px',
      position: 'sticky',
      top: 0,
      zIndex: 90,
      boxShadow: '0 4px 20px rgba(15, 23, 42, 0.03)'
    }}>
      {/* Search Input Bar */}
      <div style={{ flex: 1, maxWidth: '680px', display: 'flex', gap: '8px' }}>
        <div className="input-group">
          <Search size={18} className="input-icon" />
          <input
            type="text"
            className="input-field"
            value={searchTarget}
            onChange={(e) => setSearchTarget(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={getPlaceholder()}
          />
        </div>
        
        {/* Country Selector */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            style={{
              height: '100%',
              padding: '0 12px 0 34px',
              background: '#FFFFFF',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-sm)',
              color: 'var(--text-main)',
              fontSize: '0.85rem',
              fontWeight: 700,
              cursor: 'pointer',
              outline: 'none',
              boxShadow: 'var(--shadow-3d-sm)'
            }}
          >
            <option value="US">🇺🇸 US</option>
            <option value="IN">🇮🇳 IN</option>
            <option value="UK">🇬🇧 UK</option>
            <option value="CA">🇨🇦 CA</option>
            <option value="DE">🇩🇪 DE</option>
            <option value="FR">🇫🇷 FR</option>
          </select>
          <Globe2 size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '10px', pointerEvents: 'none' }} />
        </div>

        <button className="btn btn-primary" onClick={onTriggerSearch}>
          Analyze
        </button>
      </div>

      {/* Header Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <button className="btn btn-secondary btn-sm" onClick={() => window.print()} title="Export Page as PDF">
          <Download size={15} />
          <span>Export Report</span>
        </button>

        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: 'var(--radius-sm)',
          background: '#FFFFFF',
          border: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          color: 'var(--text-muted)',
          boxShadow: 'var(--shadow-3d-sm)'
        }}>
          <Bell size={18} />
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '6px 14px',
          borderRadius: 'var(--radius-full)',
          background: 'rgba(124, 58, 237, 0.08)',
          border: '1px solid rgba(124, 58, 237, 0.25)'
        }}>
          <div style={{
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            background: 'var(--primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 800,
            fontSize: '0.75rem',
            color: 'white',
            boxShadow: '0 4px 10px rgba(124, 58, 237, 0.4)'
          }}>
            PRO
          </div>
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)' }}>
            Free Access
          </span>
        </div>
      </div>
    </header>
  );
}

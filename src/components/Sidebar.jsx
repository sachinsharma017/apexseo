import React from 'react';
import { 
  Globe, 
  Search, 
  ShieldCheck, 
  Link2, 
  TrendingUp, 
  Sparkles,
  BarChart3,
  Layers,
  ChevronRight,
  Zap,
  Sliders,
  DollarSign,
  MapPin,
  FileText
} from 'lucide-react';

const navItems = [
  { id: 'overview', label: 'Domain Overview', icon: Globe, badge: 'Popular' },
  { id: 'keyword-magic', label: 'Keyword Magic Tool', icon: Search, badge: 'Hot' },
  { id: 'keyword-gap', label: 'Keyword Gap', icon: Sliders, badge: 'New' },
  { id: 'site-audit', label: 'Site Audit Engine', icon: ShieldCheck, badge: 'Free' },
  { id: 'backlinks', label: 'Backlink Analytics', icon: Link2 },
  { id: 'backlink-gap', label: 'Backlink Gap', icon: Link2, badge: 'New' },
  { id: 'rank-tracker', label: 'SERP Rank Tracker', icon: TrendingUp },
  { id: 'ad-research', label: 'PPC Ad Research', icon: DollarSign, badge: 'New' },
  { id: 'local-seo', label: 'Local SEO & Maps', icon: MapPin, badge: 'New' },
  { id: 'content-assistant', label: 'AI SEO Assistant', icon: Sparkles, badge: 'AI' },
  { id: 'report-builder', label: 'PDF Report Builder', icon: FileText, badge: 'New' },
];

export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside style={{
      width: '260px',
      background: 'var(--bg-sidebar)',
      borderRight: '1px solid var(--border-color)',
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      userSelect: 'none',
      boxShadow: '4px 0 24px rgba(15, 23, 42, 0.03)'
    }}>
      {/* Brand Logo */}
      <div style={{
        padding: '24px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        borderBottom: '1px solid var(--border-color)'
      }}>
        <div style={{
          width: '42px',
          height: '42px',
          borderRadius: '12px',
          background: 'linear-gradient(135deg, #7C3AED 0%, #FF5C00 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 20px rgba(124, 58, 237, 0.35)'
        }}>
          <BarChart3 size={24} color="white" />
        </div>
        <div>
          <div style={{
            fontWeight: '900',
            fontSize: '1.25rem',
            letterSpacing: '-0.03em',
            color: '#0F172A',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            Apex<span style={{ color: 'var(--accent-orange)' }}>SEO</span>
          </div>
          <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            Pro SEO Suite • 100% Free
          </div>
        </div>
      </div>

      {/* Navigation List */}
      <div style={{ flex: 1, padding: '20px 12px', overflowY: 'auto' }}>
        <div style={{ 
          fontSize: '0.7rem', 
          fontWeight: 800, 
          color: 'var(--text-dim)', 
          textTransform: 'uppercase', 
          letterSpacing: '0.08em',
          padding: '0 12px 10px 12px' 
        }}>
          SEO Tools & Research
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-sm)',
                  border: 'none',
                  background: isActive ? 'linear-gradient(90deg, rgba(124, 58, 237, 0.12) 0%, rgba(124, 58, 237, 0.04) 100%)' : 'transparent',
                  borderLeft: isActive ? '3px solid var(--primary)' : '3px solid transparent',
                  color: isActive ? 'var(--primary)' : 'var(--text-muted)',
                  fontWeight: isActive ? 700 : 600,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.2s ease',
                  width: '100%'
                }}
                className={isActive ? 'pulse-glow' : ''}
              >
                <Icon size={17} color={isActive ? 'var(--primary)' : 'currentColor'} />
                <span style={{ flex: 1 }}>{item.label}</span>
                {item.badge && (
                  <span className={`badge ${
                    item.badge === 'AI' ? 'badge-primary' : 
                    item.badge === 'Hot' ? 'badge-orange' : 
                    item.badge === 'Free' ? 'badge-green' : 'badge-cyan'
                  }`} style={{ fontSize: '0.625rem', padding: '2px 6px' }}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Free Banner */}
      <div style={{ padding: '14px 14px', borderTop: '1px solid var(--border-color)' }}>
        <div style={{
          background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.08) 0%, rgba(255, 92, 0, 0.08) 100%)',
          border: '1px solid rgba(124, 58, 237, 0.2)',
          borderRadius: 'var(--radius-sm)',
          padding: '12px',
          position: 'relative',
          boxShadow: 'var(--shadow-3d-sm)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <Zap size={15} color="var(--accent-orange)" />
            <span style={{ fontWeight: 800, fontSize: '0.8rem', color: '#0F172A' }}>
              Free Lifetime Plan
            </span>
          </div>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', lineHeight: 1.3 }}>
            Semrush features unlocked • 100% Free
          </p>
        </div>
      </div>
    </aside>
  );
}

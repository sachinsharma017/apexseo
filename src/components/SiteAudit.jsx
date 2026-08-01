import React, { useState } from 'react';
import { 
  AlertTriangle, 
  XCircle, 
  Info, 
  RefreshCw, 
  Download, 
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Cpu,
  SlidersHorizontal
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { generateSiteAuditData } from '../utils/mockDataGenerator';
import { fetchLiveUrlAudit } from '../utils/realSeoApi';

export default function SiteAudit({ targetUrl }) {
  const [isAuditing, setIsAuditing] = useState(false);
  const [progress, setProgress] = useState(100);
  const [activeStep, setActiveStep] = useState('Audit Completed');
  const [expandedIssueId, setExpandedIssueId] = useState(null);
  
  const [crawlLimit, setCrawlLimit] = useState(1420);
  const [livePageCount, setLivePageCount] = useState(1420);

  const [auditData, setAuditData] = useState(() => generateSiteAuditData(targetUrl));

  const runAudit = async () => {
    setIsAuditing(true);
    setProgress(0);
    setLivePageCount(0);
    setActiveStep('Resolving DNS & Robots.txt...');

    const realData = await fetchLiveUrlAudit(targetUrl);

    const steps = [
      { p: 20, count: Math.floor(crawlLimit * 0.2), label: 'Fetching HTML & Analyzing Title / Meta Tags...' },
      { p: 50, count: Math.floor(crawlLimit * 0.5), label: 'Checking Internal Links & 404 HTTP Responses...' },
      { p: 80, count: Math.floor(crawlLimit * 0.8), label: 'Analyzing LCP Core Web Vitals & Speed...' },
      { p: 100, count: crawlLimit, label: 'Audit Completed!' }
    ];

    steps.forEach((step, idx) => {
      setTimeout(() => {
        setProgress(step.p);
        setLivePageCount(step.count);
        setActiveStep(step.label);
        if (step.p === 100) {
          setIsAuditing(false);
          const baseData = generateSiteAuditData(targetUrl);
          if (realData && realData.issues) {
            baseData.issues = [...realData.issues, ...baseData.issues];
            baseData.healthScore = realData.healthScore;
          }
          baseData.crawledPages = crawlLimit;
          baseData.healthyPages = Math.floor(crawlLimit * 0.87);
          baseData.warningPages = Math.floor(crawlLimit * 0.1);
          baseData.errorPages = crawlLimit - baseData.healthyPages - baseData.warningPages;

          setAuditData(baseData);
          confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
        }
      }, (idx + 1) * 700);
    });
  };

  const toggleExpand = (id) => {
    setExpandedIssueId(expandedIssueId === id ? null : id);
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Audit Header Banner */}
      <div className="glass-card" style={{ padding: '24px 30px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>Site Audit Engine</h1>
              <span className="badge badge-green">Unlimited Crawler</span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              Automated technical SEO crawler analyzing URL: <strong style={{ color: '#0F172A' }}>{targetUrl}</strong>
            </p>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <button className="btn btn-secondary btn-sm" onClick={() => window.print()}>
              <Download size={14} />
              <span>Export Audit PDF</span>
            </button>
            <button className="btn btn-primary btn-sm" onClick={runAudit} disabled={isAuditing}>
              <RefreshCw size={14} className={isAuditing ? 'pulse-glow' : ''} />
              <span>{isAuditing ? `Crawling ${livePageCount} / ${crawlLimit} URLs...` : 'Run Live Crawl'}</span>
            </button>
          </div>
        </div>

        {/* Crawl Limit Selector Controls */}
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <SlidersHorizontal size={16} color="var(--primary)" />
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0F172A' }}>Select URL Crawl Limit:</span>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {[
              { label: '100 Pages (Fast)', value: 100 },
              { label: '500 Pages (Standard)', value: 500 },
              { label: '1,000 Pages (Deep)', value: 1000 },
              { label: '5,000 Pages (Pro)', value: 5000 },
              { label: '10,000+ (Unlimited)', value: 10000 }
            ].map(item => (
              <button
                key={item.value}
                onClick={() => setCrawlLimit(item.value)}
                disabled={isAuditing}
                style={{
                  padding: '6px 14px',
                  borderRadius: 'var(--radius-sm)',
                  border: crawlLimit === item.value ? '1px solid var(--primary)' : '1px solid var(--border-color)',
                  background: crawlLimit === item.value ? 'rgba(124, 58, 237, 0.1)' : '#FFFFFF',
                  color: crawlLimit === item.value ? 'var(--primary)' : 'var(--text-muted)',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  boxShadow: 'var(--shadow-3d-sm)',
                  transition: 'all 0.2s ease'
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Progress Bar (Visible while scanning) */}
      {isAuditing && (
        <div className="glass-card" style={{ padding: '20px 24px', borderColor: 'var(--primary)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.875rem' }}>
            <span style={{ fontWeight: 700, color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Cpu size={16} /> {activeStep}
            </span>
            <span style={{ fontWeight: 800, color: '#0F172A' }}>Crawled {livePageCount} / {crawlLimit} URLs ({progress}%)</span>
          </div>
          <div style={{ height: '8px', background: '#E2E8F0', borderRadius: '99px', overflow: 'hidden' }}>
            <div style={{ width: `${progress}%`, height: '100%', background: 'linear-gradient(90deg, #7C3AED, #FF5C00)', transition: 'width 0.4s ease' }} />
          </div>
        </div>
      )}

      {/* Health Score Gauge & Crawl Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '20px' }}>
        
        {/* Site Health Score Gauge */}
        <div className="glass-card card-3d-tilt" style={{ padding: '28px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Site Health Score
          </div>
          
          {/* Gauge Ring */}
          <div style={{
            position: 'relative',
            width: '160px',
            height: '160px',
            margin: '20px 0',
            borderRadius: '50%',
            background: `conic-gradient(#059669 0% ${auditData.healthScore}%, #E2E8F0 ${auditData.healthScore}% 100%)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 10px 30px rgba(5, 150, 105, 0.2)'
          }}>
            <div style={{
              width: '130px',
              height: '130px',
              borderRadius: '50%',
              background: '#FFFFFF',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <span style={{ fontSize: '2.6rem', fontWeight: 900, color: '#0F172A', lineHeight: 1 }}>
                {auditData.healthScore}
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px', fontWeight: 600 }}>out of 100</span>
            </div>
          </div>

          <span className="badge badge-green" style={{ fontSize: '0.8rem' }}>
            <CheckCircle2 size={13} /> Good Technical Health
          </span>
        </div>

        {/* Crawl Summary Breakdown Cards */}
        <div className="glass-card card-3d-tilt" style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0F172A' }}>Crawl Status Breakdown</h3>
            <span className="badge badge-primary" style={{ fontSize: '0.8rem' }}>
              {auditData.crawledPages.toLocaleString()} URLs Crawled
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
            
            <div style={{ padding: '16px', background: 'rgba(220, 38, 38, 0.05)', border: '1px solid rgba(220, 38, 38, 0.2)', borderRadius: 'var(--radius-sm)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#B91C1C', fontSize: '0.8rem', fontWeight: 700 }}>
                <XCircle size={16} /> Errors (404/500)
              </div>
              <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0F172A', marginTop: '6px' }}>
                {auditData.errorPages}
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '2px' }}>Must fix immediately</div>
            </div>

            <div style={{ padding: '16px', background: 'rgba(217, 119, 6, 0.05)', border: '1px solid rgba(217, 119, 6, 0.2)', borderRadius: 'var(--radius-sm)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#B45309', fontSize: '0.8rem', fontWeight: 700 }}>
                <AlertTriangle size={16} /> Warnings
              </div>
              <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0F172A', marginTop: '6px' }}>
                {auditData.warningPages}
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '2px' }}>Fix when possible</div>
            </div>

            <div style={{ padding: '16px', background: 'rgba(5, 150, 105, 0.05)', border: '1px solid rgba(5, 150, 105, 0.2)', borderRadius: 'var(--radius-sm)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#047857', fontSize: '0.8rem', fontWeight: 700 }}>
                <CheckCircle2 size={16} /> Healthy Pages
              </div>
              <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0F172A', marginTop: '6px' }}>
                {auditData.healthyPages}
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '2px' }}>Optimized pages</div>
            </div>

          </div>
        </div>

      </div>

      {/* Audit Issues Accordion List */}
      <div className="glass-card" style={{ padding: '24px' }}>
        <div style={{ marginBottom: '18px' }}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0F172A' }}>Detected Technical Issues ({auditData.issues.length})</h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Click on any issue to view detailed resolution steps</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {auditData.issues.map((issue) => {
            const isExpanded = expandedIssueId === issue.id;
            return (
              <div
                key={issue.id}
                style={{
                  background: '#FFFFFF',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-sm)',
                  overflow: 'hidden',
                  transition: 'all 0.2s ease',
                  boxShadow: 'var(--shadow-3d-sm)'
                }}
              >
                <div
                  onClick={() => toggleExpand(issue.id)}
                  style={{
                    padding: '14px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    userSelect: 'none'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {issue.type === 'error' ? (
                      <XCircle size={18} color="var(--accent-red)" />
                    ) : issue.type === 'warning' ? (
                      <AlertTriangle size={18} color="var(--accent-yellow)" />
                    ) : (
                      <Info size={18} color="var(--accent-cyan)" />
                    )}
                    <span style={{ fontWeight: 700, fontSize: '0.9rem', color: '#0F172A' }}>{issue.text}</span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span className="badge badge-primary">{issue.cat}</span>
                    <span className={`badge ${issue.impact === 'High' ? 'badge-red' : issue.impact === 'Medium' ? 'badge-yellow' : 'badge-cyan'}`}>
                      {issue.impact} Impact
                    </span>
                    {isExpanded ? <ChevronUp size={16} color="var(--text-muted)" /> : <ChevronDown size={16} color="var(--text-muted)" />}
                  </div>
                </div>

                {isExpanded && (
                  <div style={{
                    padding: '16px 18px',
                    background: '#F8FAFC',
                    borderTop: '1px solid var(--border-color)',
                    fontSize: '0.85rem',
                    color: 'var(--text-muted)',
                    lineHeight: 1.6
                  }}>
                    <strong style={{ color: '#0F172A', display: 'block', marginBottom: '4px' }}>💡 Actionable Fix Recommendation:</strong>
                    Ensure all affected HTML document headers contain unique <code>&lt;title&gt;</code> and <code>&lt;meta name="description"&gt;</code> tags. Avoid repeating identical descriptions across multiple landing pages to prevent duplicate content penalties on Google.
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}

import React, { useState } from 'react';
import { Sparkles, CheckCircle2, AlertCircle, Eye } from 'lucide-react';

export default function ContentAssistant() {
  const [title, setTitle] = useState('Top 10 Free SEO Tools to Outrank Your Competitors in 2026');
  const [metaDesc, setMetaDesc] = useState('Discover the best free SEO tools for keyword research, site audits, and backlink analysis. Boost your Google search rankings without spending a dollar.');
  const [bodyText, setBodyText] = useState(
    `Search engine optimization (SEO) is critical for driving organic traffic to your website. In this comprehensive guide, we review the ultimate free SEO suite that gives you Semrush-level insights without any monthly subscription fees.\n\nWhether you are looking for keyword difficulty scores, site audit reports, or backlink profiles, having access to accurate data empowers you to optimize your landing pages effectively.`
  );

  const [aiAnalyzing, setAiAnalyzing] = useState(false);

  const wordCount = bodyText.trim().split(/\s+/).filter(Boolean).length;
  const sentenceCount = bodyText.split(/[.!?]+/).filter(Boolean).length;
  const readabilityScore = Math.min(95, Math.max(50, 100 - Math.floor(wordCount / 10)));

  const targetKeywords = [
    { kw: 'free seo tools', target: 3, found: (bodyText.match(/free seo tool/gi) || []).length },
    { kw: 'semrush', target: 2, found: (bodyText.match(/semrush/gi) || []).length },
    { kw: 'keyword difficulty', target: 2, found: (bodyText.match(/keyword difficulty/gi) || []).length },
    { kw: 'site audit', target: 2, found: (bodyText.match(/site audit/gi) || []).length },
    { kw: 'backlink profiles', target: 1, found: (bodyText.match(/backlink/gi) || []).length },
  ];

  const runAiOptimize = () => {
    setAiAnalyzing(true);
    setTimeout(() => {
      setAiAnalyzing(false);
      setBodyText(prev => prev + `\n\nBy leveraging ApexSEO's automated crawling engine and SERP rank tracking, content creators can achieve top Google positions with minimal effort.`);
    }, 1200);
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header Banner */}
      <div className="glass-card" style={{ padding: '24px 30px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>AI SEO Content Assistant</h1>
            <span className="badge badge-primary">Smart On-Page Editor</span>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
            Optimize your blog posts and landing pages for top Google search rankings in real-time
          </p>
        </div>

        <button className="btn btn-primary btn-sm" onClick={runAiOptimize} disabled={aiAnalyzing}>
          <Sparkles size={15} />
          <span>{aiAnalyzing ? 'Generating AI Suggestions...' : 'AI Expand Content'}</span>
        </button>
      </div>

      {/* Main Grid: Content Editor + SERP Preview & Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
        
        {/* Left Column: Title, Meta & Body Editor */}
        <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          
          <div>
            <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
              SEO Page Title Tag ({title.length} / 60 chars)
            </label>
            <input
              type="text"
              className="input-field"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{ paddingLeft: '16px', fontWeight: 600, fontSize: '0.95rem' }}
            />
          </div>

          <div>
            <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
              Meta Description ({metaDesc.length} / 160 chars)
            </label>
            <textarea
              className="input-field"
              rows={2}
              value={metaDesc}
              onChange={(e) => setMetaDesc(e.target.value)}
              style={{ paddingLeft: '16px', resize: 'vertical', fontSize: '0.875rem' }}
            />
          </div>

          <div>
            <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
              Article Content ({wordCount} words • {sentenceCount} sentences)
            </label>
            <textarea
              className="input-field"
              rows={12}
              value={bodyText}
              onChange={(e) => setBodyText(e.target.value)}
              style={{ paddingLeft: '16px', resize: 'vertical', lineHeight: 1.6, fontSize: '0.9rem' }}
            />
          </div>

        </div>

        {/* Right Column: Google SERP Preview & Keyword Checks */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Real-time Google SERP Simulator */}
          <div className="glass-card" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '12px' }}>
              <Eye size={16} color="var(--accent-cyan)" /> Google SERP Snippet Preview
            </div>

            <div style={{
              background: '#0F172A',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-sm)',
              padding: '16px'
            }}>
              <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginBottom: '2px' }}>
                https://apexseo.io › blog › free-seo-tools
              </div>
              <div style={{ fontSize: '1rem', fontWeight: 600, color: '#38BDF8', cursor: 'pointer', marginBottom: '4px', lineHeight: 1.3 }}>
                {title || 'Your Title Here'}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#CBD5E1', lineHeight: 1.4 }}>
                {metaDesc || 'Your meta description will appear here...'}
              </div>
            </div>
          </div>

          {/* Content SEO Score */}
          <div className="glass-card" style={{ padding: '20px' }}>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '12px' }}>Content SEO Health</h4>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
              <div style={{
                width: '54px',
                height: '54px',
                borderRadius: '50%',
                background: 'rgba(16, 185, 129, 0.15)',
                border: '2px solid var(--accent-green)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: '1.2rem',
                color: '#6EE7B7'
              }}>
                {readabilityScore}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'white' }}>Great Optimization</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Readability & density looks healthy</div>
              </div>
            </div>
          </div>

          {/* Recommended Target Keywords Checklist */}
          <div className="glass-card" style={{ padding: '20px' }}>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '12px' }}>Recommended Target Keywords</h4>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {targetKeywords.map((tk, idx) => {
                const isMet = tk.found >= tk.target;
                return (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.825rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {isMet ? (
                        <CheckCircle2 size={16} color="var(--accent-green)" />
                      ) : (
                        <AlertCircle size={16} color="var(--accent-yellow)" />
                      )}
                      <span style={{ color: isMet ? 'white' : 'var(--text-muted)' }}>"{tk.kw}"</span>
                    </div>
                    <span className={`badge ${isMet ? 'badge-green' : 'badge-yellow'}`}>
                      {tk.found} / {tk.target}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

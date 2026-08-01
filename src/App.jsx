import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DomainOverview from './components/DomainOverview';
import KeywordMagic from './components/KeywordMagic';
import KeywordGap from './components/KeywordGap';
import SiteAudit from './components/SiteAudit';
import BacklinkAnalytics from './components/BacklinkAnalytics';
import BacklinkGap from './components/BacklinkGap';
import RankTracker from './components/RankTracker';
import AdResearch from './components/AdResearch';
import LocalSeo from './components/LocalSeo';
import ContentAssistant from './components/ContentAssistant';
import ReportBuilder from './components/ReportBuilder';
import { generateDomainData } from './utils/mockDataGenerator';
import { Search, Sparkles, Globe, ShieldCheck, Zap, ArrowRight } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTarget, setSearchTarget] = useState('');
  const [analyzedTarget, setAnalyzedTarget] = useState('');

  const [domainData, setDomainData] = useState(null);

  const handleTriggerSearch = (customQuery = null) => {
    const query = (customQuery !== null ? customQuery : searchTarget).trim();
    if (!query) return;
    setSearchTarget(query);
    setAnalyzedTarget(query);
    setDomainData(generateDomainData(query));

    if (!query.includes('.')) {
      if (activeTab !== 'keyword-magic') setActiveTab('keyword-magic');
    } else {
      if (activeTab !== 'overview') setActiveTab('overview');
    }
  };

  return (
    <div className="app-container">
      {/* Left Sidebar Navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="main-content">
        {/* Top Header Search & Controls */}
        <Header
          searchTarget={searchTarget}
          setSearchTarget={setSearchTarget}
          onTriggerSearch={() => handleTriggerSearch()}
          activeTab={activeTab}
        />

        {/* Dynamic View Wrapper */}
        <div className="view-wrapper">
          {/* If no query searched yet, render 3D Hero Search Section */}
          {!analyzedTarget ? (
            <div className="animate-fade-in" style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '60px 20px',
              textAlign: 'center'
            }}>
              <div style={{
                width: '72px',
                height: '72px',
                borderRadius: '24px',
                background: 'linear-gradient(135deg, #7C3AED 0%, #FF5C00 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 20px 40px rgba(124, 58, 237, 0.35)',
                marginBottom: '24px'
              }} className="animate-float-3d">
                <Sparkles size={36} color="white" />
              </div>

              <h1 style={{ fontSize: '2.8rem', fontWeight: 900, color: '#0F172A', letterSpacing: '-0.03em', maxWidth: '800px', lineHeight: 1.25 }}>
                Unlock Free Semrush-Level <span style={{ background: 'linear-gradient(135deg, #7C3AED, #FF5C00)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>SEO Intelligence</span>
              </h1>
              
              <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginTop: '12px', maxWidth: '600px', fontWeight: 500 }}>
                Enter any domain, URL, or keyword to get instant traffic estimates, keyword volume, technical audit scores, and competitor insights.
              </p>

              {/* Big 3D Hero Search Box */}
              <div className="glass-card card-3d-tilt" style={{
                width: '100%',
                maxWidth: '720px',
                marginTop: '36px',
                padding: '12px',
                display: 'flex',
                gap: '10px',
                boxShadow: '0 20px 50px -10px rgba(124, 58, 237, 0.2)'
              }}>
                <div className="input-group" style={{ flex: 1 }}>
                  <Search size={22} className="input-icon" />
                  <input
                    type="text"
                    className="input-field"
                    style={{ fontSize: '1.05rem', padding: '16px 20px 16px 52px', border: 'none', background: 'transparent', boxShadow: 'none' }}
                    value={searchTarget}
                    onChange={(e) => setSearchTarget(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleTriggerSearch()}
                    placeholder="Enter domain or keyword (e.g. google.com, amazon.com, seo)..."
                  />
                </div>
                <button className="btn btn-primary" style={{ padding: '0 32px', fontSize: '1rem', borderRadius: '12px' }} onClick={() => handleTriggerSearch()}>
                  <span>Analyze Free</span>
                  <ArrowRight size={18} />
                </button>
              </div>

              {/* Popular Quick Sample Chips */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '24px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Try Searching:</span>
                {['google.com', 'wikipedia.org', 'shopify.com', 'seo tools', 'digital marketing'].map((chip) => (
                  <button
                    key={chip}
                    onClick={() => handleTriggerSearch(chip)}
                    className="btn btn-secondary btn-sm"
                    style={{ borderRadius: 'var(--radius-full)', fontWeight: 700 }}
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {activeTab === 'overview' && (
                <DomainOverview data={domainData} />
              )}

              {activeTab === 'keyword-magic' && (
                <KeywordMagic query={analyzedTarget} onKeywordSearch={handleTriggerSearch} />
              )}

              {activeTab === 'keyword-gap' && (
                <KeywordGap />
              )}

              {activeTab === 'site-audit' && (
                <SiteAudit targetUrl={analyzedTarget.includes('://') ? analyzedTarget : `https://${analyzedTarget}`} />
              )}

              {activeTab === 'backlinks' && (
                <BacklinkAnalytics domainData={domainData} />
              )}

              {activeTab === 'backlink-gap' && (
                <BacklinkGap />
              )}

              {activeTab === 'rank-tracker' && (
                <RankTracker />
              )}

              {activeTab === 'ad-research' && (
                <AdResearch targetDomain={analyzedTarget} />
              )}

              {activeTab === 'local-seo' && (
                <LocalSeo />
              )}

              {activeTab === 'content-assistant' && (
                <ContentAssistant />
              )}

              {activeTab === 'report-builder' && (
                <ReportBuilder />
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}

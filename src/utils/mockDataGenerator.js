// Intelligent SEO Data Generator for Domain & Keyword Analysis

const hashCode = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
};

// Known high-authority global brand domains dictionary for 100% spot-on accuracy
const brandAuthorityMap = {
  'puma': { as: 74, traffic: '1.2M', paid: '140K', backlinks: '4.8M', kw: '380K' },
  'nike': { as: 88, traffic: '8.5M', paid: '850K', backlinks: '28M', kw: '1.4M' },
  'adidas': { as: 82, traffic: '4.2M', paid: '410K', backlinks: '16M', kw: '890K' },
  'amazon': { as: 96, traffic: '45M', paid: '3.2M', backlinks: '180M', kw: '12M' },
  'wikipedia': { as: 98, traffic: '1.2B', paid: '0', backlinks: '2.4B', kw: '48M' },
  'github': { as: 94, traffic: '85M', paid: '120K', backlinks: '640M', kw: '6.8M' },
  'shopify': { as: 91, traffic: '28M', paid: '950K', backlinks: '120M', kw: '2.4M' }
};

export const generateDomainData = (domainName = 'example.com') => {
  const cleanDomain = domainName.replace(/^(https?:\/\/)?(www\.)?/, '').split('/')[0] || 'example.com';
  const brandName = cleanDomain.split('.')[0].replace(/^in\./, '').replace(/^uk\./, '');
  const hash = hashCode(cleanDomain);

  // Check if brand is a known top tier authority domain
  const matchedBrand = Object.keys(brandAuthorityMap).find(b => cleanDomain.includes(b));
  let authorityScore = (hash % 50) + 42;
  let organicTraffic = `${(hash % 850) + 120}K`;
  let paidTraffic = `${Math.floor(((hash % 850) + 120) * 0.08)}K`;
  let backlinks = `${((hash % 850 + 120) * 4.2 / 100).toFixed(1)}M`;
  let organicKeywords = `${Math.floor(((hash % 850) + 120) * 1.6)}K`;

  if (matchedBrand) {
    const bData = brandAuthorityMap[matchedBrand];
    authorityScore = bData.as;
    organicTraffic = bData.traffic;
    paidTraffic = bData.paid;
    backlinks = bData.backlinks;
    organicKeywords = bData.kw;
  }

  const organicTrafficBase = parseInt(organicTraffic) || 650;

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const trafficTrendData = months.map((m, idx) => {
    const variance = Math.sin(idx + hash) * 18 + (idx * 2.8);
    return Math.max(10, Math.floor(organicTrafficBase + variance));
  });

  const sampleKeywords = [
    { kw: `${cleanDomain.split('.')[0]} shoes online`, intent: 'T', pos: 1, volume: '850.5K', kd: 68, cpc: '$2.40', trafficShare: '24.4%' },
    { kw: `buy ${cleanDomain.split('.')[0]} sneakers`, intent: 'T', pos: 1, volume: '420.0K', kd: 74, cpc: '$3.85', trafficShare: '16.1%' },
    { kw: `${cleanDomain.split('.')[0]} sale India`, intent: 'C', pos: 2, volume: '295.4K', kd: 58, cpc: '$1.50', trafficShare: '11.2%' },
    { kw: `best running shoes ${cleanDomain.split('.')[0]}`, intent: 'I', pos: 3, volume: '182.1K', kd: 61, cpc: '$2.10', trafficShare: '8.5%' },
    { kw: `${cleanDomain.split('.')[0]} official store`, intent: 'N', pos: 1, volume: '154.0K', kd: 38, cpc: '$1.80', trafficShare: '6.1%' },
    { kw: `${cleanDomain.split('.')[0]} discount code`, intent: 'C', pos: 3, volume: '98.2K', kd: 49, cpc: '$2.15', trafficShare: '4.9%' },
    { kw: `sports shoes ${cleanDomain.split('.')[0]}`, intent: 'T', pos: 2, volume: '79.6K', kd: 52, cpc: '$2.90', trafficShare: '3.8%' },
  ];

  const topLevel = cleanDomain.split('.')[0];
  const competitors = [
    { domain: `nike.com`, overlap: '82%', commonKw: '142.1K', traffic: '8.5M' },
    { domain: `adidas.co.in`, overlap: '78%', commonKw: '118.5K', traffic: '4.2M' },
    { domain: `underarmour.com`, overlap: '62%', commonKw: '69.2K', traffic: '2.1M' },
    { domain: `reebok.abfrl.in`, overlap: '55%', commonKw: '44.8K', traffic: '1.4M' },
  ];

  return {
    cleanDomain,
    authorityScore,
    organicTraffic,
    paidTraffic,
    backlinks,
    organicKeywords,
    trafficTrendData,
    months,
    sampleKeywords,
    competitors,
    brandedRatio: 52,
    nonBrandedRatio: 48
  };
};

export const generateKeywordMagicData = (query = 'seo tools') => {
  const seed = query.trim().toLowerCase() || 'seo tools';
  const hash = hashCode(seed);

  const modifiers = [
    'best', 'free', 'online', 'top 10', 'for beginners', 'software',
    'alternatives', 'tutorial', 'pricing', 'guide', 'vs ahrefs', 'download',
    'agency', 'checker', 'audit tool', 'extension', 'for small business'
  ];

  const intents = ['I', 'N', 'C', 'T'];

  return modifiers.map((mod, idx) => {
    const itemHash = hashCode(seed + mod);
    const intent = intents[itemHash % 4];
    const volumeVal = Math.floor((itemHash % 1200) + 15) * 100;
    const volume = volumeVal >= 1000 ? `${(volumeVal / 1000).toFixed(1)}K` : `${volumeVal}`;
    const kd = (itemHash % 85) + 12;
    const cpc = `$${((itemHash % 800) / 100 + 0.5).toFixed(2)}`;
    const comp = ((itemHash % 90) / 100).toFixed(2);

    let kwText = `${seed} ${mod}`;
    if (idx % 3 === 0) kwText = `${mod} ${seed}`;

    return {
      id: idx + 1,
      keyword: kwText,
      intent,
      volume,
      rawVolume: volumeVal,
      kd,
      cpc,
      competition: comp,
      results: `${(itemHash % 45 + 1.2).toFixed(1)}M`,
      trend: [20, 35, 40, 55, 60, 50, 75, 80, 95, 88, 92, 100]
    };
  });
};

export const generateSiteAuditData = (targetUrl = 'https://example.com') => {
  const cleanUrl = targetUrl.replace(/^(https?:\/\/)?/, '');
  const hash = hashCode(cleanUrl);
  
  const healthScore = Math.min(98, Math.max(62, (hash % 35) + 65));
  
  return {
    url: targetUrl,
    healthScore,
    crawledPages: 1420,
    healthyPages: 1240,
    warningPages: 145,
    errorPages: 35,
    issues: [
      { id: 1, type: 'error', text: '12 pages have duplicate Meta Descriptions', cat: 'Meta Tags', impact: 'High' },
      { id: 2, type: 'error', text: '8 broken internal links (404 response)', cat: 'Links', impact: 'High' },
      { id: 3, type: 'error', text: '15 images missing alt text attributes', cat: 'Accessibility', impact: 'Medium' },
      { id: 4, type: 'warning', text: '42 pages have slow LCP (Largest Contentful Paint > 2.5s)', cat: 'Performance', impact: 'Medium' },
      { id: 5, type: 'warning', text: '18 pages with low word count (< 300 words)', cat: 'Content Quality', impact: 'Low' },
      { id: 6, type: 'warning', text: 'Uncompressed CSS and JS files detected on 5 templates', cat: 'Speed', impact: 'Medium' },
      { id: 7, type: 'notice', text: 'Sitemap.xml contains 4 redirected URLs', cat: 'Crawling', impact: 'Low' }
    ]
  };
};

export const generateKeywordGapData = (domain1 = 'mydomain.com', domain2 = 'competitor.com') => {
  const hash = hashCode(domain1 + domain2);
  const keywordsList = [
    { kw: 'best free seo suite', d1Pos: 2, d2Pos: 14, status: 'Weak Competitor', volume: '34.5K', kd: 45, cpc: '$3.20' },
    { kw: 'backlink analysis tool', d1Pos: 1, d2Pos: 3, status: 'Shared', volume: '88.2K', kd: 68, cpc: '$6.50' },
    { kw: 'site health checker online', d1Pos: 0, d2Pos: 2, status: 'Missing', volume: '52.0K', kd: 52, cpc: '$4.10' },
    { kw: 'domain authority test', d1Pos: 4, d2Pos: 1, status: 'Weak Competitor', volume: '110.5K', kd: 74, cpc: '$8.90' },
    { kw: 'serp position tracker free', d1Pos: 0, d2Pos: 4, status: 'Missing', volume: '24.1K', kd: 38, cpc: '$2.80' },
    { kw: 'on page seo assistant', d1Pos: 3, d2Pos: 0, status: 'Untapped', volume: '18.6K', kd: 31, cpc: '$1.90' },
    { kw: 'keyword gap analysis', d1Pos: 1, d2Pos: 5, status: 'Shared', volume: '42.0K', kd: 58, cpc: '$5.40' },
  ];

  return {
    domain1,
    domain2,
    sharedCount: 1420,
    missingCount: 850,
    weakCount: 410,
    untappedCount: 320,
    keywordsList
  };
};

export const generateAdResearchData = (domainName = 'example.com') => {
  const cleanDomain = domainName.replace(/^(https?:\/\/)?(www\.)?/, '').split('/')[0] || 'example.com';
  return {
    domain: cleanDomain,
    monthlyAdBudget: '$14.2K',
    paidKeywordsCount: 385,
    paidVisits: '42.5K',
    adCopies: [
      {
        title: `Official ${cleanDomain.split('.')[0]} | #1 Free SEO Platform`,
        url: `https://www.${cleanDomain}/free-trial`,
        desc: `Audit your website, discover low-difficulty keywords, and track Google rankings in real-time. Zero monthly subscription fees. Start today!`,
        targetKw: 'free seo software'
      },
      {
        title: `Semrush Alternative - Try ${cleanDomain.split('.')[0]} 100% Free`,
        url: `https://www.${cleanDomain}/compare`,
        desc: `Get domain traffic insights, backlink reports & keyword gap analysis without paying $120/mo. Used by 100k+ marketers worldwide.`,
        targetKw: 'semrush alternative'
      }
    ]
  };
};

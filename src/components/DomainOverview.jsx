import React from 'react';
import { 
  Globe, 
  TrendingUp, 
  Users, 
  Link2, 
  Key, 
  ExternalLink,
  ArrowUpRight,
  ShieldCheck,
  Zap
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function DomainOverview({ data }) {
  const {
    cleanDomain,
    authorityScore,
    organicTraffic,
    paidTraffic,
    backlinks,
    organicKeywords,
    trafficTrendData,
    months,
    sampleKeywords,
    competitors
  } = data;

  const lineChartData = {
    labels: months,
    datasets: [
      {
        label: 'Organic Traffic (K)',
        data: trafficTrendData,
        fill: true,
        borderColor: '#7C3AED',
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 300);
          gradient.addColorStop(0, 'rgba(124, 58, 237, 0.25)');
          gradient.addColorStop(1, 'rgba(124, 58, 237, 0.0)');
          return gradient;
        },
        borderWidth: 3,
        tension: 0.4,
        pointBackgroundColor: '#FF5C00',
        pointBorderColor: '#FFFFFF',
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 8
      }
    ]
  };

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#FFFFFF',
        borderColor: '#E2E8F0',
        borderWidth: 1,
        titleColor: '#0F172A',
        bodyColor: '#64748B',
        padding: 12,
        boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
      }
    },
    scales: {
      x: {
        grid: { color: 'rgba(0, 0, 0, 0.04)' },
        ticks: { color: '#64748B', font: { weight: 600 } }
      },
      y: {
        grid: { color: 'rgba(0, 0, 0, 0.04)' },
        ticks: { color: '#64748B', font: { weight: 600 } }
      }
    }
  };

  const barChartData = {
    labels: ['Top 1-3', 'Top 4-10', '11-20', '21-50', '51-100'],
    datasets: [
      {
        label: 'Keywords Count',
        data: [1420, 3850, 6200, 11400, 18900],
        backgroundColor: ['#059669', '#0284C7', '#7C3AED', '#D97706', '#EF4444'],
        borderRadius: 8
      }
    ]
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Domain Header Banner */}
      <div className="glass-card card-3d-tilt" style={{ padding: '24px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <div style={{
            width: '56px',
            height: '56px',
            borderRadius: 'var(--radius-md)',
            background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.15) 0%, rgba(2, 132, 199, 0.15) 100%)',
            border: '1px solid var(--border-glow)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 20px rgba(124, 58, 237, 0.15)'
          }}>
            <Globe size={30} color="var(--primary)" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <h1 style={{ fontSize: '1.75rem', fontWeight: 900, color: '#0F172A' }}>{cleanDomain}</h1>
              <a href={`https://${cleanDomain}`} target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)' }}>
                <ExternalLink size={17} />
              </a>
              <span className="badge badge-green">Worldwide Database</span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '2px', fontWeight: 500 }}>
              Live Organic & Paid Search Intelligence Report
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn btn-secondary btn-sm">
            <Zap size={14} color="var(--accent-orange)" />
            <span>Compare Domains</span>
          </button>
          <button className="btn btn-primary btn-sm">
            <span>Audit Domain</span>
          </button>
        </div>
      </div>

      {/* Top 5 Key Metric Cards with 3D Depth */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '18px' }}>
        
        {/* Authority Score */}
        <div className="glass-card glass-card-interactive card-3d-tilt" style={{ padding: '22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 700 }}>
            <span>Authority Score</span>
            <ShieldCheck size={18} color="var(--primary)" />
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: '10px' }}>
            <span style={{ fontSize: '2.2rem', fontWeight: 900, color: '#0F172A' }}>{authorityScore}</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>/ 100</span>
          </div>
          <div style={{ marginTop: '10px', height: '7px', background: '#E2E8F0', borderRadius: '99px', overflow: 'hidden' }}>
            <div style={{ width: `${authorityScore}%`, height: '100%', background: 'linear-gradient(90deg, #7C3AED, #0284C7)', borderRadius: '99px' }} />
          </div>
        </div>

        {/* Organic Traffic */}
        <div className="glass-card glass-card-interactive card-3d-tilt" style={{ padding: '22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 700 }}>
            <span>Organic Search Traffic</span>
            <TrendingUp size={18} color="var(--accent-green)" />
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: '10px' }}>
            <span style={{ fontSize: '2.2rem', fontWeight: 900, color: '#0F172A' }}>{organicTraffic}</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--accent-green)', fontWeight: 700, display: 'flex', alignItems: 'center' }}>
              <ArrowUpRight size={15} /> +12.4%
            </span>
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '8px', fontWeight: 500 }}>
            Monthly estimated visitors
          </div>
        </div>

        {/* Paid Traffic */}
        <div className="glass-card glass-card-interactive card-3d-tilt" style={{ padding: '22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 700 }}>
            <span>Paid Search Traffic</span>
            <Users size={18} color="var(--accent-cyan)" />
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: '10px' }}>
            <span style={{ fontSize: '2.2rem', fontWeight: 900, color: '#0F172A' }}>{paidTraffic}</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)', fontWeight: 700, display: 'flex', alignItems: 'center' }}>
              <ArrowUpRight size={15} /> +3.1%
            </span>
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '8px', fontWeight: 500 }}>
            PPC Ads traffic
          </div>
        </div>

        {/* Backlinks */}
        <div className="glass-card glass-card-interactive card-3d-tilt" style={{ padding: '22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 700 }}>
            <span>Total Backlinks</span>
            <Link2 size={18} color="var(--accent-orange)" />
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: '10px' }}>
            <span style={{ fontSize: '2.2rem', fontWeight: 900, color: '#0F172A' }}>{backlinks}</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--accent-green)', fontWeight: 700, display: 'flex', alignItems: 'center' }}>
              <ArrowUpRight size={15} /> +8.5%
            </span>
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '8px', fontWeight: 500 }}>
            From 48.2K referring domains
          </div>
        </div>

        {/* Organic Keywords */}
        <div className="glass-card glass-card-interactive card-3d-tilt" style={{ padding: '22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 700 }}>
            <span>Organic Keywords</span>
            <Key size={18} color="var(--accent-yellow)" />
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: '10px' }}>
            <span style={{ fontSize: '2.2rem', fontWeight: 900, color: '#0F172A' }}>{organicKeywords}</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--accent-green)', fontWeight: 700, display: 'flex', alignItems: 'center' }}>
              <ArrowUpRight size={15} /> +15.2%
            </span>
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '8px', fontWeight: 500 }}>
            Ranking in Google Top 100
          </div>
        </div>

      </div>

      {/* Analytics Charts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
        
        {/* Organic Traffic Growth Line Chart */}
        <div className="glass-card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0F172A' }}>Organic Search Traffic Trend</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Estimated monthly organic visits over the past 12 months</p>
            </div>
            <span className="badge badge-primary">12 Months</span>
          </div>
          <div style={{ height: '270px' }}>
            <Line data={lineChartData} options={lineChartOptions} />
          </div>
        </div>

        {/* Keyword Position Distribution Bar Chart */}
        <div className="glass-card" style={{ padding: '24px' }}>
          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0F172A' }}>SERP Position Distribution</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Keyword count split by rank position</p>
          </div>
          <div style={{ height: '270px' }}>
            <Bar data={barChartData} options={lineChartOptions} />
          </div>
        </div>

      </div>

      {/* Top Organic Keywords Data Table */}
      <div className="glass-card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
          <div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0F172A' }}>Top Organic Keywords</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>High-performing organic search queries driving traffic to {cleanDomain}</p>
          </div>
          <button className="btn btn-secondary btn-sm">View All Keywords</button>
        </div>

        <div className="table-container">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Keyword</th>
                <th>Intent</th>
                <th>Pos</th>
                <th>Volume</th>
                <th>KD%</th>
                <th>CPC</th>
                <th>Traffic %</th>
              </tr>
            </thead>
            <tbody>
              {sampleKeywords.map((item, idx) => (
                <tr key={idx}>
                  <td style={{ fontWeight: 700, color: '#0F172A' }}>{item.kw}</td>
                  <td>
                    <span className={`intent-tag intent-${item.intent}`} title={`Intent: ${item.intent}`}>
                      {item.intent}
                    </span>
                  </td>
                  <td>
                    <span style={{
                      fontWeight: 800,
                      color: item.pos === 1 ? 'var(--accent-green)' : item.pos <= 3 ? 'var(--accent-cyan)' : 'var(--text-main)'
                    }}>
                      #{item.pos}
                    </span>
                  </td>
                  <td style={{ fontWeight: 600 }}>{item.volume}</td>
                  <td>
                    <div className="kd-bar-container">
                      <span style={{ fontSize: '0.8rem', width: '24px', fontWeight: 600 }}>{item.kd}</span>
                      <div className="kd-bar">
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
                  <td style={{ fontWeight: 700, color: 'var(--primary)' }}>{item.trafficShare}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Main Competitors Table */}
      <div className="glass-card" style={{ padding: '24px' }}>
        <div style={{ marginBottom: '18px' }}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0F172A' }}>Main Organic Competitors</h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Domains competing for similar search terms and audience</p>
        </div>

        <div className="table-container">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Competitor Domain</th>
                <th>SERP Overlap %</th>
                <th>Common Keywords</th>
                <th>Est. Organic Traffic</th>
              </tr>
            </thead>
            <tbody>
              {competitors.map((comp, idx) => (
                <tr key={idx}>
                  <td style={{ fontWeight: 800, color: 'var(--primary)' }}>{comp.domain}</td>
                  <td>
                    <span className="badge badge-primary">{comp.overlap}</span>
                  </td>
                  <td style={{ fontWeight: 600 }}>{comp.commonKw}</td>
                  <td style={{ fontWeight: 600 }}>{comp.traffic}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

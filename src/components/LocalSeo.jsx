import React, { useState } from 'react';
import { MapPin, Star, Phone, Globe, CheckCircle2, ShieldAlert } from 'lucide-react';

export default function LocalSeo() {
  const [businessName, setBusinessName] = useState('Apex Digital Agency');
  const [location, setLocation] = useState('New York, NY');

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header Banner */}
      <div className="glass-card" style={{ padding: '24px 30px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>Local SEO & Listing Manager</h1>
            <span className="badge badge-green">Google Maps Optimization</span>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
            Monitor local search visibility, Google Business Profile score, and NAP consistency
          </p>
        </div>
      </div>

      {/* Local Health Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>NAP Consistency Score</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--accent-green)', marginTop: '6px' }}>96%</div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px', display: 'block' }}>Consistent across 42 directories</span>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Google Map Pack Rank</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--accent-cyan)', marginTop: '6px' }}>#1 Rank</div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px', display: 'block' }}>Top 3 Local Pack placement</span>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Average Rating & Reviews</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: '#F59E0B', marginTop: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            4.9 <Star size={20} fill="#F59E0B" color="#F59E0B" />
          </div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px', display: 'block' }}>From 128 verified reviews</span>
        </div>
      </div>

      {/* Google Maps Local Pack Simulator */}
      <div className="glass-card" style={{ padding: '24px' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px' }}>Google Local Map Pack Preview</h3>

        <div style={{
          background: '#0F172A',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-sm)',
          padding: '20px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <MapPin size={22} color="var(--accent-red)" />
            <div>
              <div style={{ fontWeight: 800, fontSize: '1.1rem', color: 'white' }}>{businessName}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>SEO Agency in {location} • Open 24 Hours</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '16px', fontSize: '0.825rem', color: '#CBD5E1' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Star size={14} color="#F59E0B" fill="#F59E0B" /> 4.9 (128 reviews)
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Phone size={14} color="var(--accent-cyan)" /> +1 (555) 234-5678
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Globe size={14} color="var(--accent-green)" /> Website
            </span>
          </div>
        </div>
      </div>

    </div>
  );
}

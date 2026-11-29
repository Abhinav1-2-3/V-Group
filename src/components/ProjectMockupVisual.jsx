import React from 'react';
import { Activity, Server, Zap, ShoppingBag, Eye, Code, Terminal, Layers } from 'lucide-react';

export default function ProjectMockupVisual({ mockupType, title, accentColor = '#A78BFA' }) {
  if (mockupType === 'dashboard') {
    return (
      <div style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(135deg, #0e111a 0%, #151a28 100%)',
        borderRadius: '10px',
        border: '1px solid rgba(255,255,255,0.12)',
        padding: '1.25rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.85rem',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.1)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Subtle grid background */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(rgba(167, 139, 250, 0.15) 1px, transparent 1px)',
          backgroundSize: '16px 16px',
          opacity: 0.4,
          pointerEvents: 'none'
        }} />

        {/* Dashboard Top bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#EF4444' }} />
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#F59E0B' }} />
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#10B981' }} />
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginLeft: '0.5rem' }}>
              nova.telemetry.io/live
            </span>
          </div>
          <div style={{
            fontSize: '0.7rem',
            fontFamily: 'var(--font-mono)',
            padding: '0.2rem 0.5rem',
            background: 'rgba(16, 185, 129, 0.15)',
            color: '#10B981',
            borderRadius: '4px',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem'
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10B981' }} />
            STREAM ACTIVE
          </div>
        </div>

        {/* Metric cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.65rem', position: 'relative', zIndex: 1 }}>
          <div style={{ background: 'rgba(23, 27, 38, 0.85)', padding: '0.65rem', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>THROUGHPUT</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>1.42 GB/s</div>
            <div style={{ fontSize: '0.65rem', color: '#10B981' }}>+18.4% peak</div>
          </div>
          <div style={{ background: 'rgba(23, 27, 38, 0.85)', padding: '0.65rem', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>P99 LATENCY</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#A78BFA', fontFamily: 'var(--font-heading)' }}>24.2 ms</div>
            <div style={{ fontSize: '0.65rem', color: '#A78BFA' }}>Nominal</div>
          </div>
          <div style={{ background: 'rgba(23, 27, 38, 0.85)', padding: '0.65rem', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>NODE AVAILABILITY</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>99.98%</div>
            <div style={{ fontSize: '0.65rem', color: '#10B981' }}>48/48 Healthy</div>
          </div>
        </div>

        {/* Waveform / Chart Simulation */}
        <div style={{
          flex: 1,
          background: 'rgba(15, 18, 26, 0.9)',
          borderRadius: '6px',
          border: '1px solid rgba(255,255,255,0.06)',
          padding: '0.75rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          zIndex: 1
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
            <span>REAL-TIME INGRESS TRAFFIC</span>
            <span style={{ color: '#A78BFA' }}>AGGREGATED CLUSTER</span>
          </div>
          
          <svg viewBox="0 0 300 65" style={{ width: '100%', height: '55px', overflow: 'visible' }}>
            <defs>
              <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#A78BFA" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0,50 Q40,15 80,38 T160,20 T240,42 T300,10 L300,65 L0,65 Z" fill="url(#chartGrad)" />
            <path d="M0,50 Q40,15 80,38 T160,20 T240,42 T300,10" fill="none" stroke="#A78BFA" strokeWidth="2.5" />
            <circle cx="240" cy="42" r="3.5" fill="#FFFFFF" stroke="#A78BFA" strokeWidth="2" />
            <circle cx="300" cy="10" r="3.5" fill="#10B981" />
          </svg>
        </div>
      </div>
    );
  }

  if (mockupType === 'ecommerce') {
    return (
      <div style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(135deg, #18121f 0%, #24162c 100%)',
        borderRadius: '10px',
        border: '1px solid rgba(255,255,255,0.12)',
        padding: '1.25rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Editorial Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '0.65rem' }}>
          <span style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: '1rem', letterSpacing: '0.1em', color: '#FBCFE8' }}>
            A U R E L
          </span>
          <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--text-muted)' }}>
            N° 04 • CHRONOGRAPH
          </span>
        </div>

        {/* Product Visual Centerpiece */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.5rem', padding: '0.5rem 0' }}>
          {/* Dial Simulation */}
          <div style={{
            width: '90px',
            height: '90px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, #2a1b36 30%, #150f1c 90%)',
            border: '2px solid rgba(244, 114, 182, 0.4)',
            boxShadow: '0 0 25px rgba(244, 114, 182, 0.25)',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {/* Hour markers */}
            <div style={{ position: 'absolute', top: 5, width: 2, height: 6, background: '#F472B6' }} />
            <div style={{ position: 'absolute', bottom: 5, width: 2, height: 6, background: '#F472B6' }} />
            <div style={{ position: 'absolute', left: 5, width: 6, height: 2, background: '#F472B6' }} />
            <div style={{ position: 'absolute', right: 5, width: 6, height: 2, background: '#F472B6' }} />
            {/* Watch Hands */}
            <div style={{ position: 'absolute', width: 24, height: 2, background: '#FFFFFF', transform: 'rotate(-45deg)', transformOrigin: 'right center', right: '50%' }} />
            <div style={{ position: 'absolute', width: 30, height: 1.5, background: '#F472B6', transform: 'rotate(70deg)', transformOrigin: 'left center', left: '50%' }} />
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#F472B6', zIndex: 2 }} />
          </div>

          <div>
            <div style={{ fontSize: '0.75rem', color: '#F472B6', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Limited Edition</div>
            <div style={{ fontFamily: 'Georgia, serif', fontSize: '1.15rem', color: '#FFFFFF', fontWeight: 600 }}>Astral Horizon 41mm</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>Grade 5 Titanium & Obsidian</div>
            <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#FFFFFF', marginTop: '0.5rem', fontFamily: 'var(--font-heading)' }}>
              $14,200 <span style={{ fontSize: '0.75rem', fontWeight: 400, color: 'var(--text-muted)' }}>USD</span>
            </div>
          </div>
        </div>

        {/* Action bar */}
        <div style={{ display: 'flex', gap: '0.65rem' }}>
          <div style={{
            flex: 1,
            background: 'linear-gradient(135deg, #EC4899 0%, #BE185D 100%)',
            padding: '0.5rem',
            borderRadius: '6px',
            fontSize: '0.75rem',
            fontWeight: 700,
            textAlign: 'center',
            color: '#FFFFFF',
            letterSpacing: '0.05em'
          }}>
            PURCHASE ACQUISITION
          </div>
          <div style={{
            border: '1px solid rgba(255,255,255,0.15)',
            padding: '0.5rem 0.85rem',
            borderRadius: '6px',
            fontSize: '0.75rem',
            color: 'var(--text-secondary)',
            textAlign: 'center'
          }}>
            EXPLORE SPEC
          </div>
        </div>
      </div>
    );
  }

  if (mockupType === 'startup') {
    return (
      <div style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(135deg, #09131f 0%, #112236 100%)',
        borderRadius: '10px',
        border: '1px solid rgba(255,255,255,0.12)',
        padding: '1.25rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        fontFamily: 'var(--font-mono)'
      }}>
        {/* Terminal Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', color: '#60A5FA' }}>
            <Terminal size={14} />
            <span>orbit-cluster-engine: ~</span>
          </div>
          <span style={{ fontSize: '0.65rem', background: 'rgba(96, 165, 250, 0.15)', color: '#60A5FA', padding: '0.15rem 0.45rem', borderRadius: '4px' }}>
            v4.18-RELEASE
          </span>
        </div>

        {/* Code / Command view */}
        <div style={{ fontSize: '0.75rem', lineHeight: 1.6, color: '#93C5FD', padding: '0.4rem 0' }}>
          <div><span style={{ color: '#38BDF8' }}>$</span> orbit deploy --target=edge --replicas=128</div>
          <div style={{ color: '#94A3B8' }}>&gt; Initializing neural weights... [OK]</div>
          <div style={{ color: '#34D399' }}>✔ Distributed cache warm in 18ms</div>
          <div style={{ color: '#E2E8F0' }}>&gt; Endpoints synchronized: <span style={{ color: '#60A5FA' }}>us-east, eu-west, ap-south</span></div>
        </div>

        {/* Architecture Node Network */}
        <div style={{
          background: 'rgba(10, 18, 30, 0.8)',
          borderRadius: '6px',
          border: '1px solid rgba(255,255,255,0.08)',
          padding: '0.6rem 0.85rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Zap size={15} color="#60A5FA" />
            <span style={{ fontSize: '0.72rem', color: 'var(--text-primary)' }}>Distributed AI Mesh</span>
          </div>
          <span style={{ fontSize: '0.7rem', color: '#34D399' }}>99.999% SLA</span>
        </div>
      </div>
    );
  }

  // Fallback: Architectural / MONO
  return (
    <div style={{
      width: '100%',
      height: '100%',
      background: 'linear-gradient(135deg, #111116 0%, #1a1a24 100%)',
      borderRadius: '10px',
      border: '1px solid rgba(255,255,255,0.12)',
      padding: '1.25rem',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      position: 'relative'
    }}>
      {/* Brutalist Frame */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.15)', paddingBottom: '0.6rem' }}>
        <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '0.85rem', letterSpacing: '0.2em', color: '#FFFFFF' }}>
          MONO / STUDIO
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
          GRID 12×12 // S-26
        </span>
      </div>

      {/* Geometric Composition */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '0.75rem', height: '110px' }}>
        <div style={{
          border: '1px solid rgba(255,255,255,0.2)',
          background: 'rgba(255,255,255,0.03)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          padding: '0.75rem'
        }}>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.1 }}>
            CANTILEVER PAVILION
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            Tokyo • Concrete & Glass
          </div>
        </div>
        <div style={{
          display: 'grid',
          gridTemplateRows: '1fr 1fr',
          gap: '0.5rem'
        }}>
          <div style={{ border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontFamily: 'var(--font-mono)' }}>
            AXIS 01
          </div>
          <div style={{ border: '1px solid rgba(255,255,255,0.12)', background: '#FFFFFF', color: '#090B10', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
            VIEW CAD
          </div>
        </div>
      </div>

      <div style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between' }}>
        <span>STRUCTURAL PURITY</span>
        <span>ARCHITECTURAL EXPERIMENT</span>
      </div>
    </div>
  );
}

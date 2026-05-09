import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import SpotlightCard from './SpotlightCard';

const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
const PHASE_DURATIONS = [4200, 2600, 2800, 3600];
const STEP_LABELS = ['Scan', 'Analyze', 'Materials', 'Blueprint'];

const MATERIALS = ['Denim Jeans', 'Glass Jar', 'Cardboard Box'];

const ANALYTICS = [
  { label: 'Material Confidence', pct: 94, color: '#2d6a4f' },
  { label: 'Eco Recyclability',   pct: 87, color: '#52b788' },
  { label: 'Project Complexity',  pct: 38, color: '#f4a261', note: 'Easy' },
];

// Pixel-art mosaic colors simulating a photo of materials
const IMG_COLORS = [
  '#1e4a30','#2d6a4f','#1c3a28','#3c7458','#1e4a30','#2d6a4f','#3c7458','#1c3a28',
  '#b88260','#8b6040','#c49070','#b88260','#a07050','#c49070','#8b6040','#b88260',
  '#d4c4a8','#c8b488','#d4c4a8','#e0d2b4','#c8b488','#d4c4a8','#e0d2b4','#c8b488',
  '#2d4a3c','#1e3a2c','#3c5a4c','#2d4a3c','#4c6a5c','#3c5a4c','#2d4a3c','#1e3a2c',
  '#8b7048','#9c8058','#8b7048','#a08858','#9c8058','#8b7048','#a08858','#9c8058',
];

const BRACKETS = [
  { top: '5px',    left: '5px',  borderTop: '2px solid #52b788',    borderLeft: '2px solid #52b788',  borderRadius: '2px 0 0 0' },
  { top: '5px',    right: '5px', borderTop: '2px solid #52b788',    borderRight: '2px solid #52b788', borderRadius: '0 2px 0 0' },
  { bottom: '5px', left: '5px',  borderBottom: '2px solid #52b788', borderLeft: '2px solid #52b788',  borderRadius: '0 0 0 2px' },
  { bottom: '5px', right: '5px', borderBottom: '2px solid #52b788', borderRight: '2px solid #52b788', borderRadius: '0 0 2px 0' },
];

const LBL = { fontSize: '0.69rem', fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0 0 0.85rem' };

const SCAN_LOGS = [
  { time: '00:01', text: 'Camera feed initialised', color: '#9ca3af' },
  { time: '00:03', text: 'Frame captured (1280×960)', color: '#9ca3af' },
  { time: '00:05', text: 'Running object detection...', color: '#52b788' },
  { time: '00:08', text: '→ Textile detected (92%)', color: '#52b788' },
  { time: '00:11', text: '→ Glass object detected (88%)', color: '#52b788' },
  { time: '00:14', text: '→ Cardboard detected (95%)', color: '#52b788' },
  { time: '00:17', text: 'Classification complete ✓', color: '#f4a261' },
];

function ScanPhase() {
  const [visibleLogs, setVisibleLogs] = useState(0);

  useEffect(() => {
    if (visibleLogs >= SCAN_LOGS.length) return;
    const t = setTimeout(() => setVisibleLogs(v => v + 1), 340);
    return () => clearTimeout(t);
  }, [visibleLogs]);

  return (
    <div style={{ display: 'flex', gap: '0.75rem', height: '100%' }}>
      {/* Left: camera view */}
      <div style={{ flex: '0 0 44%', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <p style={{ ...LBL, margin: '0 0 0.5rem' }}>Camera feed</p>
        <div style={{ flex: 1, borderRadius: '10px', overflow: 'hidden', position: 'relative', border: '1.5px solid #e5e7eb', background: '#0d1f15' }}>
          {/* Simulated camera grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gridTemplateRows: 'repeat(6, 1fr)', height: '100%', gap: '1px' }}>
            {IMG_COLORS.slice(0, 36).map((color, i) => (
              <motion.div
                key={i}
                style={{ background: color, opacity: 0.82 }}
                animate={{ opacity: [0.65, 0.9, 0.65] }}
                transition={{ duration: 2.5 + (i % 4) * 0.4, repeat: Infinity, delay: (i % 5) * 0.2 }}
              />
            ))}
          </div>
          {/* Scan line */}
          <motion.div
            style={{
              position: 'absolute', left: 0, right: 0, height: '2px', top: '0%',
              background: 'linear-gradient(90deg, transparent, #52b788 50%, transparent)',
              boxShadow: '0 0 12px 4px rgba(82,183,136,0.8)',
            }}
            animate={{ top: ['0%', '100%', '0%'] }}
            transition={{ duration: 2.2, ease: 'easeInOut', repeat: Infinity }}
          />
          {/* Corner brackets */}
          {BRACKETS.map((s, i) => <div key={i} style={{ position: 'absolute', width: '12px', height: '12px', ...s }} />)}
          {/* REC badge */}
          <div style={{ position: 'absolute', top: '8px', right: '8px', display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(0,0,0,0.55)', borderRadius: '6px', padding: '2px 6px' }}>
            <motion.div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#ef4444' }} animate={{ opacity: [1, 0.2, 1] }} transition={{ duration: 1, repeat: Infinity }} />
            <span style={{ fontSize: '0.58rem', fontWeight: 700, color: '#fff', letterSpacing: '0.08em' }}>REC</span>
          </div>
        </div>
        {/* Status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <motion.div style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#52b788', flexShrink: 0 }} animate={{ opacity: [1, 0.2, 1] }} transition={{ duration: 0.9, repeat: Infinity }} />
          <span style={{ fontSize: '0.73rem', color: '#6b7280', fontWeight: 500 }}>Live scanning...</span>
        </div>
      </div>

      {/* Right: output terminal */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <p style={{ ...LBL, margin: '0 0 0.5rem' }}>Detection log</p>
        <div style={{ flex: 1, background: '#0d1f15', borderRadius: '10px', padding: '0.7rem 0.85rem', overflow: 'hidden', fontFamily: "'SF Mono', 'Fira Code', monospace" }}>
          <AnimatePresence>
            {SCAN_LOGS.slice(0, visibleLogs).map((log, i) => (
              <motion.div
                key={i}
                style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.38rem', alignItems: 'flex-start' }}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.22 }}
              >
                <span style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.25)', flexShrink: 0, marginTop: '1px' }}>{log.time}</span>
                <span style={{ fontSize: '0.68rem', color: log.color, lineHeight: 1.4 }}>{log.text}</span>
              </motion.div>
            ))}
          </AnimatePresence>
          {/* Blinking cursor */}
          {visibleLogs < SCAN_LOGS.length && (
            <motion.span style={{ display: 'inline-block', width: '7px', height: '13px', background: '#52b788', verticalAlign: 'middle', borderRadius: '1px' }} animate={{ opacity: [1, 0, 1] }} transition={{ duration: 0.7, repeat: Infinity }} />
          )}
        </div>
      </div>
    </div>
  );
}

function AnalyticsPhase() {
  return (
    <div>
      <p style={LBL}>Analysis results</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem' }}>
        {ANALYTICS.map((item, i) => (
          <div key={i}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.92rem', color: '#374151', fontWeight: 600 }}>{item.label}</span>
              <motion.span
                style={{ fontSize: '0.92rem', fontWeight: 700, color: item.color }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 + i * 0.28 }}
              >
                {item.note || `${item.pct}%`}
              </motion.span>
            </div>
            <div style={{ height: '10px', background: '#e5e7eb', borderRadius: '999px', overflow: 'hidden' }}>
              <motion.div
                style={{ height: '100%', background: item.color, borderRadius: '999px' }}
                initial={{ width: '0%' }}
                animate={{ width: `${item.pct}%` }}
                transition={{ duration: 0.9, delay: 0.15 + i * 0.25, ease: 'easeOut' }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MaterialsPhase() {
  return (
    <div>
      <p style={LBL}>Materials detected</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {MATERIALS.map((mat, i) => (
          <motion.div
            key={i}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.85rem',
              background: '#f0f9f4', borderRadius: '12px', padding: '0.85rem 1rem',
              border: '1.5px solid #d8f3dc',
            }}
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.38, delay: 0.1 + i * 0.22, ease: 'easeOut' }}
          >
            <motion.div
              style={{
                width: '26px', height: '26px', borderRadius: '50%', background: '#52b788',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.8rem', color: '#fff', fontWeight: 700, flexShrink: 0,
              }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 12, delay: 0.18 + i * 0.22 }}
            >
              ✓
            </motion.div>
            <span style={{ fontSize: '1rem', fontWeight: 600, color: '#1b1b1b' }}>{mat}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function BlueprintPhase() {
  return (
    <div>
      <p style={LBL}>Blueprint generated</p>
      <motion.div
        style={{ background: '#1a2e22', borderRadius: '16px', padding: '1.4rem 1.5rem' }}
        initial={{ opacity: 0, y: 16, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
          <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: '#52b788', fontSize: '0.75rem', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, flexShrink: 0 }}>✓</div>
          <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)', fontWeight: 600 }}>Blueprint Generated!</span>
        </div>
        <p style={{ fontSize: '1.3rem', fontWeight: 800, color: '#fff', margin: '0 0 0.75rem' }}>Patchwork Tote Bag</p>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.1rem' }}>
          <span style={{ background: 'rgba(82,183,136,0.2)', color: '#52b788', fontSize: '0.8rem', fontWeight: 700, padding: '0.28rem 0.7rem', borderRadius: '999px' }}>Easy</span>
          <span style={{ background: 'rgba(244,162,97,0.2)', color: '#f4a261', fontSize: '0.8rem', fontWeight: 700, padding: '0.28rem 0.7rem', borderRadius: '999px' }}>+120 Eco-Points</span>
          <span style={{ background: 'rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.55)', fontSize: '0.8rem', fontWeight: 600, padding: '0.28rem 0.7rem', borderRadius: '999px' }}>45 min</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {['Cut denim into strips','Clean and dry the jar','Assemble base straps'].map((step, i) => (
            <motion.div
              key={i}
              style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35 + i * 0.18 }}
            >
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#52b788', background: 'rgba(82,183,136,0.15)', borderRadius: '50%', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{i + 1}</span>
              <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.75)', fontWeight: 500 }}>{step}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

const PHASE_COMPONENTS = [ScanPhase, AnalyticsPhase, MaterialsPhase, BlueprintPhase];

export default function ScannerWidget() {
  const [cycle, setCycle] = useState(0);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    let elapsed = 0;
    const timers = PHASE_DURATIONS.slice(0, -1).map((dur, i) => {
      elapsed += dur;
      return setTimeout(() => setPhase(i + 1), elapsed);
    });
    elapsed += PHASE_DURATIONS[PHASE_DURATIONS.length - 1];
    const resetTimer = setTimeout(() => { setPhase(0); setCycle(c => c + 1); }, elapsed);
    return () => { timers.forEach(clearTimeout); clearTimeout(resetTimer); };
  }, [cycle]);

  const PhaseComponent = PHASE_COMPONENTS[phase];

  return (
    <SpotlightCard
      spotlightColor="rgba(82,183,136,0.13)"
      style={{
        background: '#fff', borderRadius: '22px',
        boxShadow: '0 32px 72px rgba(0,0,0,0.14)', overflow: 'hidden',
        width: '520px', flexShrink: 0, fontFamily: FONT, userSelect: 'none',
        display: 'flex', flexDirection: 'column',
      }}
    >
      {/* macOS title bar */}
      <div style={{ background: '#f5f5f5', padding: '0.75rem 1.4rem', display: 'flex', alignItems: 'center', gap: '6px', borderBottom: '1px solid #e5e7eb', flexShrink: 0 }}>
        {['#ff5f57', '#febc2e', '#28c840'].map((c, i) => (
          <span key={i} style={{ width: '11px', height: '11px', borderRadius: '50%', background: c, flexShrink: 0, display: 'inline-block' }} />
        ))}
        <span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#9ca3af', marginLeft: '0.55rem' }}>ReCraft Scanner</span>
      </div>

      {/* Step progress indicator */}
      <div style={{ padding: '1rem 1.6rem 0.9rem', borderBottom: '1px solid #e5e7eb', display: 'flex', alignItems: 'center', flexShrink: 0 }}>
        {STEP_LABELS.map((label, i) => (
          <React.Fragment key={i}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem' }}>
              <div style={{
                width: '26px', height: '26px', borderRadius: '50%',
                background: phase > i ? '#52b788' : phase === i ? '#2d6a4f' : '#e5e7eb',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.72rem', fontWeight: 700,
                color: phase >= i ? '#fff' : '#9ca3af',
                transition: 'background 0.4s ease',
              }}>
                {phase > i ? '✓' : i + 1}
              </div>
              <span style={{ fontSize: '0.66rem', fontWeight: 600, color: phase >= i ? '#2d6a4f' : '#9ca3af', whiteSpace: 'nowrap', transition: 'color 0.4s' }}>{label}</span>
            </div>
            {i < STEP_LABELS.length - 1 && (
              <div style={{ flex: 1, height: '1.5px', background: phase > i ? '#52b788' : '#e5e7eb', margin: '0 6px 18px', transition: 'background 0.4s ease' }} />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Fixed-height content area — position:relative + absolute children prevents any height change */}
      <div style={{ position: 'relative', height: '360px', flexShrink: 0, overflow: 'hidden' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={`${cycle}-${phase}`}
            style={{ position: 'absolute', inset: 0, padding: '1.5rem 1.6rem', overflow: 'hidden' }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28 }}
          >
            <PhaseComponent />
          </motion.div>
        </AnimatePresence>
      </div>
    </SpotlightCard>
  );
}

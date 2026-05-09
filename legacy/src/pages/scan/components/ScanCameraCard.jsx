import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Button from '../../../components/common/button';

const OPTION_CARD = {
  flex: 1, background: 'var(--app-surface)', borderRadius: '20px', padding: '2rem',
  boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
  display: 'flex', flexDirection: 'column', gap: '1.4rem',
};
const OPTION_HEADER = { display: 'flex', alignItems: 'flex-start', gap: '1rem' };
const OPTION_TITLE = { fontSize: '1.2rem', fontWeight: 800, color: 'var(--app-text)', margin: '0 0 0.3rem' };
const OPTION_DESC = { fontSize: '0.85rem', color: 'var(--app-text-muted)', margin: 0, lineHeight: 1.6 };

const VIEWFINDER_BASE = {
  border: '2px dashed #52b788', borderRadius: '16px', background: '#f0fdf4',
  padding: '2.5rem 1.5rem', display: 'flex', flexDirection: 'column',
  alignItems: 'center', gap: '0.65rem', textAlign: 'center',
  minHeight: '160px', justifyContent: 'center',
  position: 'relative', overflow: 'hidden',
};
const VIEWFINDER_SCANNING = { background: '#e6f4ea', borderColor: '#2d6a4f' };
const VF_LABEL = { fontSize: '0.92rem', fontWeight: 600, color: 'var(--app-text)', margin: 0 };
const VF_HINT = { fontSize: '0.75rem', color: 'var(--app-text-muted)', margin: 0 };
const VF_STATUS = { fontSize: '0.9rem', fontWeight: 600, color: '#2d6a4f', margin: 0 };
const VF_SCANLINE = { position: 'absolute', left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg, transparent, #52b788, transparent)' };
const VF_DROP = { fontSize: '0.72rem', color: '#2d6a4f', margin: '0.35rem 0 0' };
const PREVIEW_WRAP = {
  width: '100%',
  maxWidth: '340px',
  borderRadius: '12px',
  overflow: 'hidden',
  border: '1px solid rgba(45, 106, 79, 0.2)',
  boxShadow: '0 4px 14px rgba(0,0,0,0.08)',
};
const PREVIEW_IMG = { width: '100%', height: '160px', objectFit: 'cover', display: 'block' };
const PREVIEW_META = {
  fontSize: '0.7rem',
  color: '#2d6a4f',
  background: 'rgba(216, 243, 220, 0.85)',
  padding: '0.35rem 0.6rem',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
};
const FILE_ROW = { display: 'flex', gap: '0.7rem', flexWrap: 'wrap' };

const FILE_INFO = {
  fontSize: '0.75rem',
  color: '#2d6a4f',
  margin: 0,
  padding: '0.45rem 0.6rem',
  borderRadius: '10px',
  background: 'rgba(216, 243, 220, 0.62)',
  border: '1px solid rgba(45, 106, 79, 0.16)',
};

export default function ScanCameraCard({
  scanning,
  scanDone,
  scanLogs,
  onScan,
  onAttachFile,
  selectedFile,
  selectedPreviewUrl,
  logEndRef,
}) {
  const fileInputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);

  function openFilePicker() {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  }

  function onFileChange(event) {
    const file = event.target.files?.[0];
    if (file) {
      onAttachFile(file);
      event.target.value = '';
    }
  }

  function onDrop(event) {
    event.preventDefault();
    setDragActive(false);
    const file = event.dataTransfer?.files?.[0];
    if (file) {
      onAttachFile(file);
    }
  }

  function onDragOver(event) {
    event.preventDefault();
    setDragActive(true);
  }

  function onDragLeave() {
    setDragActive(false);
  }

  return (
    <section style={OPTION_CARD}>
      <div style={OPTION_HEADER}>
        <div>
          <h2 style={OPTION_TITLE}>Scan with Camera</h2>
          <p style={OPTION_DESC}>Point your camera at your materials, or attach an image from your files and let AI identify them instantly.</p>
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={onFileChange}
      />

      <div
        style={{
          ...VIEWFINDER_BASE,
          ...(scanning ? VIEWFINDER_SCANNING : {}),
          ...(dragActive ? { borderColor: '#2d6a4f', background: '#dff3e8' } : {}),
        }}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
      >
        {scanning ? (
          <>
            <motion.div style={VF_SCANLINE} animate={{ top: ['10%', '85%', '10%'] }} transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }} />
            <motion.p style={VF_STATUS} animate={{ opacity: [0.6, 1] }} transition={{ repeat: Infinity, repeatType: 'reverse', duration: 1, ease: 'easeInOut' }}>Scanning materials…</motion.p>
          </>
        ) : selectedPreviewUrl ? (
          <>
            <div style={PREVIEW_WRAP}>
              <img src={selectedPreviewUrl} alt="Selected scan material" style={PREVIEW_IMG} />
              <p style={PREVIEW_META}>{selectedFile?.name || 'Attached image'}</p>
            </div>
            <p style={VF_HINT}>Attached image preview</p>
          </>
        ) : (
          <>
            <p style={VF_LABEL}>Camera preview</p>
            <p style={VF_HINT}>Click attach to open File Explorer, or drag an image here</p>
            <p style={VF_DROP}>Drop image here</p>
          </>
        )}
      </div>

      <div style={FILE_ROW}>
        <Button variant="outline" onClick={openFilePicker} disabled={scanning}>
          Attach Image
        </Button>
        <Button variant="secondary" onClick={onScan} disabled={scanning}>
          {scanning ? 'Scanning…' : 'Open Camera & Scan'}
        </Button>
      </div>

      {selectedFile && !scanning && (
        <p style={FILE_INFO}>Attached file: {selectedFile.name}</p>
      )}

      {(scanning || scanDone) && (
        <div style={{ background: '#0d1f15', borderRadius: '12px', padding: '0.85rem 1rem', fontFamily: "'SF Mono', 'Fira Code', monospace", maxHeight: '160px', overflowY: 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '0.6rem', paddingBottom: '0.45rem', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#ef4444' }} />
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#f59e0b' }} />
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e' }} />
            <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.35)', marginLeft: 'auto', letterSpacing: '0.04em' }}>scanner.output</span>
          </div>
          <AnimatePresence>
            {scanLogs.map((log, index) => (
              <motion.div
                key={index}
                style={{ display: 'flex', gap: '0.55rem', marginBottom: '0.3rem', alignItems: 'flex-start' }}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
              >
                <span style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.22)', flexShrink: 0, marginTop: '1px' }}>{log.time}</span>
                <span style={{ fontSize: '0.72rem', color: log.color, lineHeight: 1.5 }}>{log.text}</span>
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={logEndRef} />
          {scanning && (
            <motion.span
              style={{ display: 'inline-block', width: 7, height: 13, background: '#52b788', borderRadius: '1px', verticalAlign: 'middle' }}
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.7, repeat: Infinity }}
            />
          )}
          {scanDone && (
            <motion.p
              style={{ fontSize: '0.72rem', color: '#52b788', margin: '0.4rem 0 0', fontWeight: 600 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              ✓ Results added to &quot;Type it in&quot;
            </motion.p>
          )}
        </div>
      )}
    </section>
  );
}
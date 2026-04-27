import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PageShell from '../../components/layout/PageShell';
import ScanHeader from './components/ScanHeader';
import ScanCameraCard from './components/ScanCameraCard';
import ScanOrDivider from './components/ScanOrDivider';
import ScanTypeCard from './components/ScanTypeCard';

const BODY = {
  display: 'flex', alignItems: 'flex-start', gap: 0,
  padding: '2rem 8vw 1rem', maxWidth: '1100px', margin: '0 auto',
};


const SUGGESTED_TAGS = [
  { label: 'Cardboard', color: '#d8f3dc', text: '#2d6a4f' },
  { label: 'Glass Jar',  color: '#dbeafe', text: '#1d4ed8' },
  { label: 'Old Denim', color: '#ede9fe', text: '#6d28d9' },
  { label: 'Plastic Bottle', color: '#fef9c3', text: '#a16207' },
  { label: 'Tin Can',   color: '#ffe4e6', text: '#be123c' },
  { label: 'Wine Cork', color: '#ffedd5', text: '#c2410c' },
];

const LOG_SEQUENCE = [
  { delay: 0,    time: '00:01', text: 'Setting up camera...', color: '#9ca3af' },
  { delay: 480,  time: '00:03', text: 'Capturing frame (1280×960)...', color: '#9ca3af' },
  { delay: 960,  time: '00:06', text: 'Running object detection...', color: '#52b788' },
  { delay: 1440, time: '00:09', text: '→ Textile material detected (91%)', color: '#52b788' },
  { delay: 1860, time: '00:12', text: '→ Glass surface detected (87%)', color: '#52b788' },
  { delay: 2280, time: '00:15', text: '→ Cardboard detected (95%)', color: '#52b788' },
  { delay: 2760, time: '00:18', text: 'Analysis complete — 3 items found ✓', color: '#f4a261' },
];

function Scan() {
  const [text, setText] = useState('');
  const [scanning, setScanning] = useState(false);
  const [scanLogs, setScanLogs] = useState([]);
  const [scanDone, setScanDone] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedPreviewUrl, setSelectedPreviewUrl] = useState('');
  const logEndRef = useRef(null);

  useEffect(() => {
    return () => {
      if (selectedPreviewUrl) {
        URL.revokeObjectURL(selectedPreviewUrl);
      }
    };
  }, [selectedPreviewUrl]);

  useEffect(() => {
    if (logEndRef.current) logEndRef.current.scrollIntoView({ behavior: 'smooth' });
  }, [scanLogs]);
  const navigate = useNavigate();

  function handleCameraScan() {
    setScanning(true);
    setScanLogs([]);
    setScanDone(false);
    const sequence = selectedFile
      ? [
          { delay: 0, time: '00:01', text: `File attached: ${selectedFile.name}`, color: '#9ca3af' },
          { delay: 420, time: '00:03', text: 'Loading image from your device...', color: '#9ca3af' },
          ...LOG_SEQUENCE,
        ]
      : LOG_SEQUENCE;

    sequence.forEach(({ delay, time, text: t, color }) => {
      setTimeout(() => setScanLogs(prev => [...prev, { time, text: t, color }]), delay);
    });

    const completeDelay = selectedFile ? 3720 : 3300;
    setTimeout(() => {
      setText(prev => prev ? prev + ', Textile, Glass Jar, Cardboard' : 'Textile, Glass Jar, Cardboard');
      setScanning(false);
      setScanDone(true);
    }, completeDelay);
  }

  function handleAttachFile(file) {
    if (!file) return;

    if (selectedPreviewUrl) {
      URL.revokeObjectURL(selectedPreviewUrl);
    }

    setSelectedFile(file);
    if (file.type.startsWith('image/')) {
      setSelectedPreviewUrl(URL.createObjectURL(file));
    } else {
      setSelectedPreviewUrl('');
    }
    setScanDone(false);
  }

  function appendTag(label) {
    setText(prev => prev ? prev + ', ' + label : label);
  }

  function handleFind() {
    navigate(`/blueprints?q=${encodeURIComponent(text.trim())}`);
  }

  return (
    <PageShell>
      <ScanHeader />

      <div style={BODY}>
        <ScanCameraCard
          scanning={scanning}
          scanDone={scanDone}
          scanLogs={scanLogs}
          onScan={handleCameraScan}
          onAttachFile={handleAttachFile}
          selectedFile={selectedFile}
          selectedPreviewUrl={selectedPreviewUrl}
          logEndRef={logEndRef}
        />
        <ScanOrDivider />
        <ScanTypeCard
          text={text}
          onTextChange={setText}
          tags={SUGGESTED_TAGS}
          onAddTag={appendTag}
          onFind={handleFind}
        />
      </div>

    </PageShell>
  );
}

export default Scan;

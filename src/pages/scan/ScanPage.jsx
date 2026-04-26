import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const suggestedTags = [
  "Cardboard",
  "Glass Jar",
  "Old Denim",
  "Plastic Bottle",
  "Tin Can",
  "Wine Cork"
];

const scanSteps = [
  { text: "Booting vision model...", tag: null },
  { text: "Reading object edges and shape...", tag: "Cardboard" },
  { text: "Material signature found: Plastic Bottle", tag: "Plastic Bottle" },
  { text: "Secondary match: Tin Can", tag: "Tin Can" },
  { text: "Scan complete. Tags ready.", tag: null }
];

function ScanPage() {
  const [manualInput, setManualInput] = useState("");
  const [selectedFileName, setSelectedFileName] = useState("");
  const [scanning, setScanning] = useState(false);
  const [scanDone, setScanDone] = useState(false);
  const [scanLogs, setScanLogs] = useState([]);
  const [detectedTags, setDetectedTags] = useState([]);
  const [scanLineOffset, setScanLineOffset] = useState(0);

  const fileInputRef = useRef(null);
  const scanLogRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (scanLogRef.current) {
      scanLogRef.current.scrollTop = scanLogRef.current.scrollHeight;
    }
  }, [scanLogs]);

  useEffect(() => {
    if (!scanning) {
      setScanLineOffset(0);
      return undefined;
    }

    const id = setInterval(() => {
      setScanLineOffset((prev) => (prev >= 78 ? 0 : prev + 4));
    }, 90);

    return () => clearInterval(id);
  }, [scanning]);

  const combinedTags = useMemo(() => {
    const fromInput = manualInput
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    return Array.from(new Set([...detectedTags, ...fromInput]));
  }, [detectedTags, manualInput]);

  const appendTagToInput = (tag) => {
    const current = manualInput
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    if (current.includes(tag)) {
      return;
    }

    const next = [...current, tag];
    setManualInput(next.join(", "));
  };

  const handleStartScan = () => {
    if (scanning) {
      return;
    }

    setScanDone(false);
    setScanLogs([]);
    setScanning(true);

    let stepIndex = 0;

    const id = setInterval(() => {
      const step = scanSteps[stepIndex];

      setScanLogs((prev) => [...prev, step.text]);
      if (step.tag) {
        setDetectedTags((prev) => Array.from(new Set([...prev, step.tag])));
        appendTagToInput(step.tag);
      }

      stepIndex += 1;

      if (stepIndex >= scanSteps.length) {
        clearInterval(id);
        setScanning(false);
        setScanDone(true);
      }
    }, 700);
  };

  const handleChooseFile = (event) => {
    const file = event.target.files && event.target.files[0];
    if (!file) {
      return;
    }

    setSelectedFileName(file.name);
    setScanLogs((prev) => [...prev, `Image attached: ${file.name}`]);

    const simulatedTag = "Glass Jar";
    setDetectedTags((prev) => Array.from(new Set([...prev, simulatedTag])));
    appendTagToInput(simulatedTag);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    const file = event.dataTransfer.files && event.dataTransfer.files[0];
    if (!file) {
      return;
    }

    setSelectedFileName(file.name);
    setScanLogs((prev) => [...prev, `Image dropped: ${file.name}`]);

    const simulatedTag = "Old Denim";
    setDetectedTags((prev) => Array.from(new Set([...prev, simulatedTag])));
    appendTagToInput(simulatedTag);
  };

  const handleFindBlueprints = () => {
    const query = combinedTags.join(" ").trim();
    navigate(`/blueprints?q=${encodeURIComponent(query)}`);
  };

  return (
    <main style={styles.page}>
      <div style={styles.headerWrap}>
        <p style={styles.breadcrumb}>Home &gt; Scan Materials</p>
        <p style={styles.miniBadge}>AI-Powered</p>
        <h1 style={styles.title}>What do you have?</h1>
        <p style={styles.subtitle}>
          Tell us what materials you have lying around and we&apos;ll find relevant upcycling blueprints.
        </p>
      </div>

      <section style={styles.grid}>
        <article style={styles.card}>
          <h2 style={styles.cardTitle}>Scan with Camera</h2>
          <p style={styles.cardHint}>
            Point your camera at your materials or drop an image and our AI will identify them.
          </p>

          <div
            style={styles.viewfinder}
            onDrop={handleDrop}
            onDragOver={(event) => event.preventDefault()}
          >
            {scanning ? (
              <div style={{ ...styles.scanLine, top: `${scanLineOffset}%` }} />
            ) : null}
            <p style={styles.viewfinderTitle}>Camera preview</p>
            <p style={styles.viewfinderSub}>Attach or drop an image, then scan.</p>
          </div>

          <div ref={scanLogRef} style={styles.logPanel}>
            {scanLogs.length === 0 ? (
              <p style={styles.logPlaceholder}>No scan logs yet.</p>
            ) : (
              scanLogs.map((log, index) => (
                <p key={`${log}-${index}`} style={styles.logLine}>
                  {log}
                </p>
              ))
            )}
          </div>

          {scanDone ? <p style={styles.successText}>Scan complete. Material tags added.</p> : null}
          {selectedFileName ? <p style={styles.fileName}>Selected: {selectedFileName}</p> : null}

          <div style={styles.cameraActions}>
            <button
              type="button"
              style={styles.secondaryButton}
              onClick={() => fileInputRef.current && fileInputRef.current.click()}
            >
              Attach Image
            </button>
            <button type="button" style={styles.primaryButton} onClick={handleStartScan}>
              {scanning ? "Scanning..." : "Open Camera & Scan"}
            </button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleChooseFile}
            style={{ display: "none" }}
          />
        </article>

        <div style={styles.dividerWrap}>
          <span style={styles.divider}>OR</span>
        </div>

        <article style={styles.card}>
          <h2 style={styles.cardTitle}>Type it in</h2>
          <p style={styles.cardHint}>Describe what you have and we&apos;ll suggest relevant material tags.</p>

          <textarea
            value={manualInput}
            onChange={(event) => setManualInput(event.target.value)}
            style={styles.textarea}
            placeholder="e.g. I have cardboard, old magazines, and a few glass jars"
          />

          <p style={styles.tagHint}>Tap a tag to add it</p>
          <div style={styles.tagWrap}>
            {suggestedTags.map((tag) => (
              <button key={tag} type="button" style={styles.tag} onClick={() => appendTagToInput(tag)}>
                {tag}
              </button>
            ))}
          </div>

          {combinedTags.length > 0 ? (
            <div style={styles.detectedWrap}>
              {combinedTags.map((tag) => (
                <span key={tag} style={styles.detectedTag}>
                  {tag}
                </span>
              ))}
            </div>
          ) : null}

          <button type="button" style={styles.findButton} onClick={handleFindBlueprints}>
            Find My Blueprints
          </button>
          <p style={styles.findHint}>We&apos;ll match your materials with upcycling ideas instantly.</p>
        </article>
      </section>
    </main>
  );
}

const styles = {
  page: {
    minHeight: "calc(100vh - 58px)",
    background: "#dfeae4",
    padding: "28px 8vw 48px"
  },
  headerWrap: {
    textAlign: "center",
    maxWidth: "760px",
    margin: "0 auto 26px"
  },
  breadcrumb: {
    margin: "0 0 14px",
    textAlign: "left",
    fontSize: "12px",
    color: "#3f5249"
  },
  miniBadge: {
    display: "inline-block",
    margin: "0 0 8px",
    fontSize: "11px",
    fontWeight: 700,
    color: "#2f7a57",
    background: "#dff3e8",
    borderRadius: "999px",
    padding: "4px 10px",
    letterSpacing: "0.08em",
    textTransform: "uppercase"
  },
  title: {
    margin: "0 0 8px",
    fontSize: "52px",
    lineHeight: 1,
    color: "#18251f"
  },
  subtitle: {
    margin: 0,
    color: "#40544a",
    fontSize: "15px",
    lineHeight: 1.5
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr auto 1fr",
    gap: "12px",
    alignItems: "start"
  },
  card: {
    background: "#ffffff",
    borderRadius: "14px",
    border: "1px solid #d4e0d8",
    boxShadow: "0 10px 26px rgba(16, 40, 28, 0.08)",
    padding: "18px"
  },
  cardTitle: {
    margin: "0 0 4px",
    fontSize: "28px",
    color: "#1f2a24"
  },
  cardHint: {
    margin: "0 0 12px",
    color: "#51645a",
    fontSize: "13px"
  },
  viewfinder: {
    position: "relative",
    minHeight: "170px",
    borderRadius: "12px",
    border: "2px dashed #52b883",
    background: "#ecf9f2",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    marginBottom: "10px"
  },
  scanLine: {
    position: "absolute",
    left: 0,
    right: 0,
    height: "2px",
    background: "linear-gradient(90deg, transparent 0%, #1f8f5d 50%, transparent 100%)",
    boxShadow: "0 0 8px rgba(31, 143, 93, 0.8)"
  },
  viewfinderTitle: {
    margin: 0,
    color: "#1f2a24",
    fontWeight: 700
  },
  viewfinderSub: {
    margin: "4px 0 0",
    fontSize: "12px",
    color: "#547062"
  },
  logPanel: {
    minHeight: "90px",
    maxHeight: "120px",
    borderRadius: "10px",
    background: "#09140f",
    color: "#9ef2c6",
    border: "1px solid #1d3a2f",
    padding: "10px",
    overflowY: "auto",
    marginBottom: "10px"
  },
  logPlaceholder: {
    margin: 0,
    color: "#709988",
    fontSize: "12px"
  },
  logLine: {
    margin: "0 0 4px",
    fontSize: "12px",
    fontFamily: "ui-monospace, Menlo, Monaco, Consolas, monospace"
  },
  successText: {
    margin: "0 0 4px",
    color: "#1b764f",
    fontWeight: 700,
    fontSize: "12px"
  },
  fileName: {
    margin: "0 0 10px",
    color: "#4c5f55",
    fontSize: "12px"
  },
  cameraActions: {
    display: "flex",
    gap: "8px"
  },
  primaryButton: {
    flex: 1,
    border: "none",
    borderRadius: "10px",
    padding: "11px 12px",
    background: "#2f7a57",
    color: "#ffffff",
    fontWeight: 700,
    cursor: "pointer"
  },
  secondaryButton: {
    border: "1px solid #a7cab8",
    borderRadius: "10px",
    padding: "11px 12px",
    background: "#f5fbf7",
    color: "#245741",
    fontWeight: 700,
    cursor: "pointer"
  },
  dividerWrap: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100%"
  },
  divider: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "42px",
    height: "42px",
    borderRadius: "50%",
    background: "#ffffff",
    border: "1px solid #d1ddd5",
    color: "#5a6d63",
    fontWeight: 700,
    fontSize: "12px"
  },
  textarea: {
    width: "100%",
    minHeight: "98px",
    resize: "vertical",
    borderRadius: "10px",
    border: "1px solid #cad9d0",
    padding: "12px",
    fontSize: "14px",
    lineHeight: 1.5,
    boxSizing: "border-box",
    marginBottom: "10px"
  },
  tagHint: {
    margin: "0 0 8px",
    fontSize: "12px",
    color: "#4e6358"
  },
  tagWrap: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    marginBottom: "10px"
  },
  tag: {
    border: "1px solid #cde1d5",
    background: "#f5fbf7",
    color: "#2f5f47",
    borderRadius: "999px",
    padding: "6px 10px",
    fontSize: "11px",
    fontWeight: 700,
    cursor: "pointer"
  },
  detectedWrap: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    marginBottom: "12px"
  },
  detectedTag: {
    borderRadius: "999px",
    background: "#d8f1e2",
    color: "#21553f",
    border: "1px solid #9dceaf",
    padding: "5px 10px",
    fontSize: "11px",
    fontWeight: 700
  },
  findButton: {
    width: "100%",
    border: "none",
    borderRadius: "10px",
    padding: "12px",
    background: "#b6d2c5",
    color: "#1a2e25",
    fontWeight: 700,
    cursor: "pointer"
  },
  findHint: {
    margin: "8px 0 0",
    fontSize: "12px",
    color: "#51645a",
    textAlign: "center"
  }
};

export default ScanPage;

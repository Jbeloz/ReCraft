import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { colors } from "../../assets/palette";
import { fonts, fontSizes, fontWeights } from "../../assets/fonts";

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
  const [selectedPreviewUrl, setSelectedPreviewUrl] = useState("");
  const [scanning, setScanning] = useState(false);
  const [scanDone, setScanDone] = useState(false);
  const [scanLogs, setScanLogs] = useState([]);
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
    return () => {
      if (selectedPreviewUrl) {
        URL.revokeObjectURL(selectedPreviewUrl);
      }
    };
  }, [selectedPreviewUrl]);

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
    return manualInput
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }, [manualInput]);

  const appendTagToInput = (tag) => {
    setManualInput((prev) => {
      const current = prev
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

      if (current.includes(tag)) return prev;

      const next = [...current, tag];
      return next.join(", ");
    });
  };

  const removeTag = (tagToRemove) => {
    setManualInput((prev) => {
      const tags = prev
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
        .filter((t) => t !== tagToRemove);
      return tags.join(", ");
    });
  };

  const handleStartScan = () => {
    if (scanning) return;

    setScanDone(false);
    setScanLogs([]);
    setScanning(true);

    let stepIndex = 0;
    const id = setInterval(() => {
      const step = scanSteps[stepIndex];

      setScanLogs((prev) => [...prev, step.text]);
      if (step.tag) {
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
    const file = event.target.files?.[0];
    if (!file) return;

    if (selectedPreviewUrl) {
      URL.revokeObjectURL(selectedPreviewUrl);
    }

    setSelectedFileName(file.name);
    if (file.type.startsWith("image/")) {
      setSelectedPreviewUrl(URL.createObjectURL(file));
    } else {
      setSelectedPreviewUrl("");
    }
    setScanLogs((prev) => [...prev, `Image attached: ${file.name}`]);

    const simulatedTag = "Glass Jar";
    appendTagToInput(simulatedTag);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (!file) return;

    if (selectedPreviewUrl) {
      URL.revokeObjectURL(selectedPreviewUrl);
    }

    setSelectedFileName(file.name);
    if (file.type.startsWith("image/")) {
      setSelectedPreviewUrl(URL.createObjectURL(file));
    } else {
      setSelectedPreviewUrl("");
    }
    setScanLogs((prev) => [...prev, `Image dropped: ${file.name}`]);

    const simulatedTag = "Old Denim";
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
            {scanning && <div style={{ ...styles.scanLine, top: `${scanLineOffset}%` }} />}
            {selectedPreviewUrl ? (
              <>
                <img src={selectedPreviewUrl} alt="Selected material" style={styles.previewImage} />
                <p style={styles.viewfinderSub}>Preview loaded. Click Open Camera &amp; Scan to analyze.</p>
              </>
            ) : (
              <>
                <p style={styles.viewfinderTitle}>Camera preview</p>
                <p style={styles.viewfinderSub}>Attach or drop an image, then scan.</p>
              </>
            )}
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

          {scanDone && <p style={styles.successText}>Scan complete. Material tags added.</p>}
          {selectedFileName && <p style={styles.fileName}>Selected: {selectedFileName}</p>}

          <div style={styles.cameraActions}>
            <button
              type="button"
              style={styles.secondaryButton}
              onClick={() => fileInputRef.current?.click()}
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

          {combinedTags.length > 0 && (
            <div style={styles.detectedWrap}>
              {combinedTags.map((tag) => (
                <span
                  key={tag}
                  style={styles.detectedTag}
                  onClick={() => removeTag(tag)}
                  title="Click to remove"
                >
                  {tag} ✕
                </span>
              ))}
            </div>
          )}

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
    background: colors.background,
    padding: "28px 8vw 48px"
  },
  headerWrap: {
    textAlign: "center",
    maxWidth: "760px",
    margin: "0 auto 26px",
    fontFamily: fonts.primary
  },
  breadcrumb: {
    margin: "0 0 14px",
    textAlign: "left",
    fontSize: fontSizes.xs,
    color: colors.textMuted,
    fontFamily: fonts.primary
  },
  miniBadge: {
    display: "inline-block",
    margin: "0 0 8px",
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    color: colors.primary,
    background: colors.successBg,
    borderRadius: "999px",
    padding: "4px 10px",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    fontFamily: fonts.primary
  },
  title: {
    margin: "0 0 8px",
    fontSize: "52px",
    lineHeight: 1,
    color: colors.text,
    fontFamily: fonts.primary,
    fontWeight: fontWeights.bold,
    letterSpacing: "-0.04em"
  },
  subtitle: {
    margin: 0,
    color: colors.textMuted,
    fontSize: fontSizes.lg,
    lineHeight: 1.5,
    fontFamily: fonts.primary
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr auto 1fr",
    gap: "12px",
    alignItems: "start"
  },
  card: {
    background: colors.card,
    borderRadius: "14px",
    border: `1px solid ${colors.border}`,
    boxShadow: "0 10px 26px rgba(16, 40, 28, 0.08)",
    padding: "18px",
    fontFamily: fonts.primary
  },
  cardTitle: {
    margin: "0 0 4px",
    fontSize: fontSizes["2xl"],
    color: colors.text,
    fontWeight: fontWeights.bold,
    fontFamily: fonts.primary
  },
  cardHint: {
    margin: "0 0 12px",
    color: colors.textMuted,
    fontSize: fontSizes.sm,
    fontFamily: fonts.primary
  },
  viewfinder: {
    position: "relative",
    minHeight: "170px",
    borderRadius: "12px",
    border: `2px dashed ${colors.primaryLight}`,
    background: colors.successBg,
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
    background: `linear-gradient(90deg, transparent 0%, ${colors.primary} 50%, transparent 100%)`,
    boxShadow: `0 0 8px ${colors.primary}CC`
  },
  viewfinderTitle: {
    margin: 0,
    color: colors.text,
    fontWeight: fontWeights.bold,
    fontFamily: fonts.primary
  },
  viewfinderSub: {
    margin: "4px 0 0",
    fontSize: fontSizes.xs,
    color: colors.textMuted,
    fontFamily: fonts.primary
  },
  previewImage: {
    width: "100%",
    height: "100%",
    maxHeight: "170px",
    objectFit: "cover",
    borderRadius: "10px"
  },
  logPanel: {
    minHeight: "90px",
    maxHeight: "120px",
    borderRadius: "10px",
    background: colors.black,
    color: colors.successBg,
    border: `1px solid ${colors.primaryDark}`,
    padding: "10px",
    overflowY: "auto",
    marginBottom: "10px",
    fontFamily: fonts.primary
  },
  logPlaceholder: {
    margin: 0,
    color: colors.textLight,
    fontSize: fontSizes.xs,
    fontFamily: fonts.primary
  },
  logLine: {
    margin: "0 0 4px",
    fontSize: fontSizes.xs,
    fontFamily: fonts.primary,
    letterSpacing: "0.01em"
  },
  successText: {
    margin: "0 0 4px",
    color: colors.primary,
    fontWeight: fontWeights.bold,
    fontSize: fontSizes.xs,
    fontFamily: fonts.primary
  },
  fileName: {
    margin: "0 0 10px",
    color: colors.textMuted,
    fontSize: fontSizes.xs,
    fontFamily: fonts.primary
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
    background: colors.primary,
    color: colors.card,
    fontWeight: fontWeights.bold,
    cursor: "pointer",
    fontFamily: fonts.primary
  },
  secondaryButton: {
    border: `1px solid ${colors.borderLight}`,
    borderRadius: "10px",
    padding: "11px 12px",
    background: colors.backgroundLight,
    color: colors.textDark,
    fontWeight: fontWeights.bold,
    cursor: "pointer",
    fontFamily: fonts.primary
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
    background: colors.card,
    border: `1px solid ${colors.border}`,
    color: colors.textMuted,
    fontWeight: fontWeights.bold,
    fontSize: fontSizes.xs,
    fontFamily: fonts.primary
  },
  textarea: {
    width: "100%",
    minHeight: "98px",
    resize: "vertical",
    borderRadius: "10px",
    border: `1px solid ${colors.border}`,
    padding: "12px",
    fontSize: fontSizes.sm,
    lineHeight: 1.5,
    boxSizing: "border-box",
    marginBottom: "10px",
    fontFamily: fonts.primary,
    color: colors.text
  },
  tagHint: {
    margin: "0 0 8px",
    fontSize: fontSizes.xs,
    color: colors.textMuted,
    fontFamily: fonts.primary
  },
  tagWrap: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    marginBottom: "10px"
  },
  tag: {
    border: `1px solid ${colors.borderLight}`,
    background: colors.backgroundLight,
    color: colors.textDark,
    borderRadius: "999px",
    padding: "6px 10px",
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    cursor: "pointer",
    fontFamily: fonts.primary
  },
  detectedWrap: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    marginBottom: "12px"
  },
  detectedTag: {
    borderRadius: "999px",
    background: colors.successBg,
    color: colors.text,
    border: `1px solid ${colors.borderLight}`,
    padding: "5px 10px",
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    fontFamily: fonts.primary,
    cursor: "pointer",
    transition: "background 0.2s ease",
    ":hover": {
      background: colors.errorBg,
      color: colors.error,
      borderColor: colors.errorLight
    }
  },
  findButton: {
    width: "100%",
    border: "none",
    borderRadius: "10px",
    padding: "12px",
    background: colors.primaryLight,
    color: colors.card,
    fontWeight: fontWeights.bold,
    cursor: "pointer",
    fontFamily: fonts.primary
  },
  findHint: {
    margin: "8px 0 0",
    fontSize: fontSizes.xs,
    color: colors.textMuted,
    textAlign: "center",
    fontFamily: fonts.primary
  }
};

export default ScanPage;

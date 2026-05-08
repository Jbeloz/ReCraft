import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { scanMaterials } from "../../api";
import { colors } from "../../assets/palette";
import { fonts, fontSizes, fontWeights } from "../../assets/fonts";
import Breadcrumb from "../../components/layout/Breadcrumb";

const suggestedTags = [
  "Cardboard",
  "Glass Jar",
  "Old Denim",
  "Plastic Bottle",
  "Tin Can",
  "Wine Cork",
];

function ScanPage() {
  const [manualInput, setManualInput] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedFileName, setSelectedFileName] = useState("");
  const [selectedPreviewUrl, setSelectedPreviewUrl] = useState("");
  const [scanning, setScanning] = useState(false);
  const [scanDone, setScanDone] = useState(false);
  const [scanError, setScanError] = useState("");
  const [scanSource, setScanSource] = useState("");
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

  const handleStartScan = async () => {
    if (scanning) return;

    if (!selectedFile) {
      setScanError("Attach an image before scanning.");
      setScanLogs((prev) => [...prev, "Scan blocked: no image attached."]);
      return;
    }

    setScanDone(false);
    setScanError("");
    setScanSource("");
    setScanLogs(["Uploading image to scan endpoint..."]);
    setScanning(true);

    try {
      const result = await scanMaterials(selectedFile);
      const detected = result.materials || [];

      detected.forEach((item) => {
        appendTagToInput(item.label);
      });

      setScanSource(result.source || "fallback");
      setScanLogs((prev) => [
        ...prev,
        `Scan source: ${result.source || "fallback"}`,
        ...detected.map((item) => `${item.label} (${Math.round(Number(item.confidence || 0) * 100)}%)`),
        "Scan complete. Tags ready.",
      ]);
      setScanDone(true);
    } catch (error) {
      setScanError(error?.message || "Scan failed. Try another image.");
      setScanLogs((prev) => [...prev, "Scan failed. Try another image."]);
    } finally {
      setScanning(false);
    }
  };

  const handleChooseFile = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (selectedPreviewUrl) {
      URL.revokeObjectURL(selectedPreviewUrl);
    }

    setSelectedFile(file);
    setSelectedFileName(file.name);
    if (file.type.startsWith("image/")) {
      setSelectedPreviewUrl(URL.createObjectURL(file));
    } else {
      setSelectedPreviewUrl("");
    }
    setScanLogs((prev) => [...prev, `Image attached: ${file.name}`]);
    setScanDone(false);
    setScanError("");
  };

  const handleDrop = (event) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (!file) return;

    if (selectedPreviewUrl) {
      URL.revokeObjectURL(selectedPreviewUrl);
    }

    setSelectedFile(file);
    setSelectedFileName(file.name);
    if (file.type.startsWith("image/")) {
      setSelectedPreviewUrl(URL.createObjectURL(file));
    } else {
      setSelectedPreviewUrl("");
    }
    setScanLogs((prev) => [...prev, `Image dropped: ${file.name}`]);
    setScanDone(false);
    setScanError("");
  };

  const handleFindBlueprints = () => {
    const materials = combinedTags.join(",").trim();
    navigate(`/blueprints?materials=${encodeURIComponent(materials)}`);
  };

  return (
    <main style={styles.page}>
      <Breadcrumb items={[{ label: "Home", path: "/" }, { label: "Scan Materials" }]} />

      <section style={styles.headerSection}>
        <div style={styles.headerInner}>
          <span style={styles.miniBadge}>AI-Powered</span>
          <h1 style={styles.title}>What do you have?</h1>
          <p style={styles.subtitle}>
            Tell us what materials you have lying around and we&apos;ll find relevant upcycling blueprints.
          </p>
        </div>
      </section>

      <section style={styles.contentSection}>
        <div style={styles.contentInner}>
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

            {scanDone && (
              <p style={styles.successText}>
                Scan complete. Material tags added{scanSource ? ` via ${scanSource}.` : "."}
              </p>
            )}
            {scanError && <p style={styles.errorText}>{scanError}</p>}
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
                {scanning ? "Scanning..." : "Scan Image"}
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
                    {tag} &times;
                  </span>
                ))}
              </div>
            )}

            <button type="button" style={styles.findButton} onClick={handleFindBlueprints}>
              Find My Blueprints
            </button>
            <p style={styles.findHint}>We&apos;ll match your materials with upcycling ideas instantly.</p>
          </article>
        </div>
      </section>
    </main>
  );
}

const styles = {
  page: {
    minHeight: "calc(100vh - 4rem)",
    background: colors.background,
    fontFamily: fonts.primary,
  },
  headerSection: {
    width: "100%",
    textAlign: "center",
    padding: "2rem 2.5rem 1.6rem",
  },
  headerInner: {
    maxWidth: "48rem",
    margin: "0 auto",
  },
  miniBadge: {
    display: "inline-block",
    marginBottom: "0.5rem",
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    color: colors.primary,
    background: colors.successBg,
    borderRadius: "999px",
    padding: "0.25rem 0.6rem",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
  },
  title: {
    margin: "0 0 0.5rem",
    fontSize: "2.6rem",
    lineHeight: 1,
    color: colors.text,
    fontWeight: fontWeights.bold,
    letterSpacing: "-0.04em",
  },
  subtitle: {
    margin: 0,
    color: colors.textMuted,
    fontSize: fontSizes.lg,
    lineHeight: 1.5,
  },
  contentSection: {
    width: "100%",
    padding: "0 0 3rem",
  },
  contentInner: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 2.5rem",
    display: "grid",
    gridTemplateColumns: "1fr auto 1fr",
    gap: "0.8rem",
    alignItems: "start",
  },
  card: {
    background: colors.card,
    borderRadius: "0.875rem",
    border: `1px solid ${colors.border}`,
    boxShadow: "0 0.625rem 1.625rem rgba(16, 40, 28, 0.08)",
    padding: "1.2rem",
  },
  cardTitle: {
    margin: "0 0 0.25rem",
    fontSize: fontSizes["2xl"],
    color: colors.text,
    fontWeight: fontWeights.bold,
  },
  cardHint: {
    margin: "0 0 0.8rem",
    color: colors.textMuted,
    fontSize: fontSizes.sm,
  },
  viewfinder: {
    position: "relative",
    minHeight: "10.6rem",
    borderRadius: "0.75rem",
    border: `2px dashed ${colors.primaryLight}`,
    background: colors.successBg,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    marginBottom: "0.6rem",
  },
  scanLine: {
    position: "absolute",
    left: 0,
    right: 0,
    height: "2px",
    background: `linear-gradient(90deg, transparent 0%, ${colors.primary} 50%, transparent 100%)`,
    boxShadow: `0 0 8px ${colors.primary}CC`,
  },
  viewfinderTitle: {
    margin: 0,
    color: colors.text,
    fontWeight: fontWeights.bold,
  },
  viewfinderSub: {
    margin: "0.25rem 0 0",
    fontSize: fontSizes.xs,
    color: colors.textMuted,
  },
  previewImage: {
    width: "100%",
    height: "100%",
    maxHeight: "10.6rem",
    objectFit: "cover",
    borderRadius: "0.625rem",
  },
  logPanel: {
    minHeight: "5.6rem",
    maxHeight: "7.5rem",
    borderRadius: "0.625rem",
    background: colors.black,
    color: colors.successBg,
    border: `1px solid ${colors.primaryDark}`,
    padding: "0.6rem",
    overflowY: "auto",
    marginBottom: "0.6rem",
  },
  logPlaceholder: {
    margin: 0,
    color: colors.textLight,
    fontSize: fontSizes.xs,
  },
  logLine: {
    margin: "0 0 0.25rem",
    fontSize: fontSizes.xs,
    letterSpacing: "0.01em",
  },
  successText: {
    margin: "0 0 0.25rem",
    color: colors.primary,
    fontWeight: fontWeights.bold,
    fontSize: fontSizes.xs,
  },
  errorText: {
    margin: "0 0 0.25rem",
    color: colors.error,
    fontWeight: fontWeights.bold,
    fontSize: fontSizes.xs,
  },
  fileName: {
    margin: "0 0 0.6rem",
    color: colors.textMuted,
    fontSize: fontSizes.xs,
  },
  cameraActions: {
    display: "flex",
    gap: "0.5rem",
  },
  primaryButton: {
    flex: 1,
    border: "none",
    borderRadius: "0.625rem",
    padding: "0.7rem 0.75rem",
    background: colors.primary,
    color: colors.card,
    fontWeight: fontWeights.bold,
    cursor: "pointer",
    fontSize: fontSizes.sm,
    fontFamily: fonts.primary,
  },
  secondaryButton: {
    border: `1px solid ${colors.borderLight}`,
    borderRadius: "0.625rem",
    padding: "0.7rem 0.75rem",
    background: colors.backgroundLight,
    color: colors.textDark,
    fontWeight: fontWeights.bold,
    cursor: "pointer",
    fontSize: fontSizes.sm,
    fontFamily: fonts.primary,
  },
  dividerWrap: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100%",
  },
  divider: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "2.6rem",
    height: "2.6rem",
    borderRadius: "50%",
    background: colors.card,
    border: `1px solid ${colors.border}`,
    color: colors.textMuted,
    fontWeight: fontWeights.bold,
    fontSize: fontSizes.xs,
  },
  textarea: {
    width: "100%",
    minHeight: "6.1rem",
    resize: "vertical",
    borderRadius: "0.625rem",
    border: `1px solid ${colors.border}`,
    padding: "0.75rem",
    fontSize: fontSizes.sm,
    lineHeight: 1.5,
    boxSizing: "border-box",
    marginBottom: "0.6rem",
    fontFamily: fonts.primary,
    color: colors.text,
  },
  tagHint: {
    margin: "0 0 0.5rem",
    fontSize: fontSizes.xs,
    color: colors.textMuted,
  },
  tagWrap: {
    display: "flex",
    flexWrap: "wrap",
    gap: "0.5rem",
    marginBottom: "0.6rem",
  },
  tag: {
    border: `1px solid ${colors.borderLight}`,
    background: colors.backgroundLight,
    color: colors.textDark,
    borderRadius: "999px",
    padding: "0.35rem 0.6rem",
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    cursor: "pointer",
    fontFamily: fonts.primary,
  },
  detectedWrap: {
    display: "flex",
    flexWrap: "wrap",
    gap: "0.5rem",
    marginBottom: "0.8rem",
  },
  detectedTag: {
    borderRadius: "999px",
    background: colors.successBg,
    color: colors.text,
    border: `1px solid ${colors.borderLight}`,
    padding: "0.3rem 0.6rem",
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    cursor: "pointer",
    transition: "background 0.2s ease",
  },
  findButton: {
    width: "100%",
    border: "none",
    borderRadius: "0.625rem",
    padding: "0.75rem",
    background: colors.primaryLight,
    color: colors.card,
    fontWeight: fontWeights.bold,
    cursor: "pointer",
    fontSize: fontSizes.sm,
    fontFamily: fonts.primary,
  },
  findHint: {
    margin: "0.5rem 0 0",
    fontSize: fontSizes.xs,
    color: colors.textMuted,
    textAlign: "center",
  },
};

export default ScanPage;

import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchBlueprintById } from "../../api";
import { colors } from "../../assets/palette";
import { fonts, fontSizes, fontWeights } from "../../assets/fonts";

function BlueprintDetailPage() {
  const { id } = useParams();

  const [loading, setLoading] = useState(true);
  const [blueprint, setBlueprint] = useState(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [caption, setCaption] = useState("");

  useEffect(() => {
    setLoading(true);
    setCompleted(false);
    setStepIndex(0);

    fetchBlueprintById(id).then((result) => {
      setBlueprint(result);
      setLoading(false);
    });
  }, [id]);

  const steps = blueprint?.steps || [];
  const currentStep = steps[stepIndex];

  const progressLabel = useMemo(() => {
    if (!steps.length) {
      return "0/0";
    }
    return `${Math.min(stepIndex + 1, steps.length)}/${steps.length}`;
  }, [stepIndex, steps.length]);

  if (loading) {
    return <main style={styles.simpleState}>Loading blueprint...</main>;
  }

  if (!blueprint) {
    return (
      <main style={styles.simpleState}>
        <p style={styles.stateTitle}>Blueprint not found.</p>
        <Link to="/blueprints" style={styles.backLink}>
          Back to blueprints
        </Link>
      </main>
    );
  }

  const handleNext = () => {
    if (stepIndex >= steps.length - 1) {
      setCompleted(true);
      return;
    }
    setStepIndex((prev) => prev + 1);
  };

  const handleBack = () => {
    setStepIndex((prev) => Math.max(0, prev - 1));
  };

  return (
    <main style={styles.page}>
      <section style={{ ...styles.header, background: blueprint.headerBg || "#dceee5" }}>
        <p style={styles.breadcrumb}>Home &gt; Blueprints &gt; {blueprint.title}</p>
        <div style={styles.headerGrid}>
          <div>
            <h1 style={styles.title}>{blueprint.title}</h1>
            <p style={styles.description}>{blueprint.description}</p>
            <p style={styles.headerMeta}>
              {blueprint.difficulty} • {blueprint.time} • {blueprint.builds} builds • {blueprint.category}
            </p>
          </div>
          <div style={{ ...styles.headerImage, backgroundImage: `url(${blueprint.image})` }} />
        </div>
      </section>

      <section style={styles.bodyGrid}>
        <aside style={styles.aside}>
          <div style={styles.asideCard}>
            <p style={styles.asideTitle}>Materials</p>
            {blueprint.materialItems.map((item) => (
              <p key={item} style={styles.asideText}>
                • {item}
              </p>
            ))}
          </div>

          <div style={styles.asideCard}>
            <p style={styles.asideTitle}>Progress</p>
            <p style={styles.progressText}>{progressLabel}</p>
            <p style={styles.asideText}>{completed ? "Completed" : "In progress"}</p>
          </div>

          <div style={styles.asideCard}>
            <p style={styles.asideTitle}>Tips</p>
            {blueprint.tips.map((tip) => (
              <p key={tip} style={styles.asideText}>
                • {tip}
              </p>
            ))}
          </div>
        </aside>

        <div>
          {completed ? (
            <article style={styles.wizardCard}>
              <p style={styles.successBadge}>Build Complete</p>
              <h2 style={styles.wizardTitle}>Share your finished project</h2>
              <div style={styles.uploadRow}>
                <div style={styles.uploadBox}>Before image</div>
                <div style={styles.uploadBox}>After image</div>
              </div>
              <textarea
                value={caption}
                onChange={(event) => setCaption(event.target.value)}
                placeholder="Write a short caption for your gallery post"
                style={styles.captionInput}
              />
              <p style={styles.ecoPreview}>Eco-Points preview: +{blueprint.builds}</p>
              <button type="button" style={styles.primaryButton}>
                Submit to Gallery
              </button>
              <button type="button" style={styles.secondaryButton} onClick={() => setCompleted(false)}>
                Back to steps
              </button>
            </article>
          ) : (
            <article style={styles.wizardCard}>
              <div style={{ ...styles.stepImage, backgroundImage: `url(${currentStep.image})` }} />

              <div style={styles.dotRow}>
                {steps.map((step, index) => (
                  <span key={step.title} style={styles.dot(index, stepIndex)} />
                ))}
              </div>

              <div style={styles.stepBody}>
                <h2 style={styles.wizardTitle}>{currentStep.title}</h2>
                <p style={styles.wizardText}>{currentStep.description}</p>
              </div>

              <div style={styles.stepActions}>
                <button type="button" style={styles.secondaryButton} onClick={handleBack} disabled={stepIndex === 0}>
                  Back
                </button>
                <button type="button" style={styles.primaryButton} onClick={handleNext}>
                  {stepIndex === steps.length - 1 ? "Finish" : "Next"}
                </button>
              </div>
            </article>
          )}
        </div>
      </section>
    </main>
  );
}

const styles = {
  page: {
    minHeight: "calc(100vh - 58px)",
    background: colors.background,
    padding: "24px 8vw 40px",
    fontFamily: fonts.primary
  },
  simpleState: {
    minHeight: "calc(100vh - 58px)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    background: colors.background,
    color: colors.text,
    fontFamily: fonts.primary
  },
  stateTitle: {
    margin: "0 0 8px",
    fontWeight: fontWeights.semibold
  },
  backLink: {
    color: colors.primary,
    textDecoration: "none"
  },
  header: {
    border: `1px solid ${colors.border}`,
    borderRadius: "16px",
    padding: "16px",
    marginBottom: "14px"
  },
  breadcrumb: {
    margin: "0 0 10px",
    color: colors.textDark,
    fontSize: fontSizes.xs
  },
  headerGrid: {
    display: "grid",
    gap: "12px",
    gridTemplateColumns: "1.2fr 1fr",
    alignItems: "center"
  },
  title: {
    margin: "0 0 6px",
    color: colors.text,
    fontSize: "34px",
    lineHeight: 1.1,
    fontWeight: fontWeights.bold
  },
  description: {
    margin: "0 0 10px",
    color: colors.textDark,
    fontSize: fontSizes.sm,
    lineHeight: 1.5
  },
  headerMeta: {
    margin: 0,
    color: colors.primaryDark,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.semibold
  },
  headerImage: {
    width: "100%",
    height: "220px",
    borderRadius: "12px",
    backgroundSize: "cover",
    backgroundPosition: "center"
  },
  bodyGrid: {
    display: "grid",
    gridTemplateColumns: "320px minmax(0, 1fr)",
    gap: "12px",
    alignItems: "start"
  },
  aside: {
    position: "sticky",
    top: "72px",
    display: "grid",
    gap: "10px"
  },
  asideCard: {
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "12px",
    boxShadow: "0 8px 18px rgba(16, 40, 28, 0.08)",
    padding: "12px"
  },
  asideTitle: {
    margin: "0 0 8px",
    color: colors.text,
    fontWeight: fontWeights.semibold,
    fontSize: fontSizes.base
  },
  asideText: {
    margin: "0 0 6px",
    color: colors.textMuted,
    fontSize: fontSizes.xs,
    lineHeight: 1.4
  },
  progressText: {
    margin: "0 0 6px",
    color: colors.primary,
    fontWeight: fontWeights.bold
  },
  wizardCard: {
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "14px",
    boxShadow: "0 10px 24px rgba(16, 40, 28, 0.08)",
    overflow: "hidden",
    padding: "12px"
  },
  stepImage: {
    width: "100%",
    height: "320px",
    borderRadius: "12px",
    backgroundSize: "cover",
    backgroundPosition: "center"
  },
  dotRow: {
    display: "flex",
    justifyContent: "center",
    gap: "8px",
    padding: "10px 0 4px"
  },
  dot: (index, current) => ({
    width: index === current ? "18px" : "10px",
    height: "10px",
    borderRadius: "999px",
    background: index <= current ? colors.primary : "#d4dfd9",
    transition: "all 150ms ease"
  }),
  stepBody: {
    padding: "8px 4px"
  },
  wizardTitle: {
    margin: "0 0 8px",
    color: colors.text,
    fontSize: "24px",
    fontWeight: fontWeights.semibold
  },
  wizardText: {
    margin: 0,
    color: colors.textMuted,
    fontSize: fontSizes.sm,
    lineHeight: 1.55
  },
  stepActions: {
    display: "flex",
    justifyContent: "space-between",
    gap: "10px",
    paddingTop: "8px"
  },
  successBadge: {
    margin: "0 0 8px",
    display: "inline-block",
    color: colors.primary,
    background: "#dff3e8",
    borderRadius: "999px",
    fontWeight: fontWeights.bold,
    fontSize: fontSizes.xs,
    padding: "5px 10px"
  },
  uploadRow: {
    display: "grid",
    gap: "10px",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    marginBottom: "10px"
  },
  uploadBox: {
    border: `1px dashed ${colors.border}`,
    borderRadius: "10px",
    minHeight: "100px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: colors.textMuted,
    fontSize: fontSizes.sm,
    background: "#f8fcfa"
  },
  captionInput: {
    width: "100%",
    minHeight: "88px",
    border: `1px solid ${colors.border}`,
    borderRadius: "10px",
    padding: "10px",
    boxSizing: "border-box",
    resize: "vertical",
    fontFamily: fonts.primary,
    marginBottom: "8px"
  },
  ecoPreview: {
    margin: "0 0 10px",
    color: colors.primary,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold
  },
  primaryButton: {
    border: "none",
    borderRadius: "10px",
    padding: "10px 12px",
    background: colors.primary,
    color: colors.white,
    fontWeight: fontWeights.bold,
    cursor: "pointer"
  },
  secondaryButton: {
    border: `1px solid ${colors.border}`,
    borderRadius: "10px",
    padding: "10px 12px",
    background: "#f7fbf9",
    color: colors.textDark,
    fontWeight: fontWeights.semibold,
    cursor: "pointer"
  }
};

export default BlueprintDetailPage;

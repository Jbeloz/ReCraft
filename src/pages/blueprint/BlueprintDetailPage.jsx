import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchBlueprintById } from "../../api";
import { colors } from "../../assets/palette";
import { fonts, fontSizes, fontWeights } from "../../assets/fonts";
import Breadcrumb from "../../components/layout/Breadcrumb";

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
      <Breadcrumb
        items={[
          { label: "Home", path: "/" },
          { label: "Blueprints", path: "/blueprints" },
          { label: blueprint.title },
        ]}
      />

      <section style={styles.contentSection}>
        <div style={styles.contentInner}>
          <section style={{ ...styles.header, background: blueprint.headerBg || "#dceee5" }}>
            <div style={styles.headerGrid}>
              <div>
                <h1 style={styles.title}>{blueprint.title}</h1>
                <p style={styles.description}>{blueprint.description}</p>
                <p style={styles.headerMeta}>
                  {blueprint.difficulty} &bull; {blueprint.time} &bull; {blueprint.builds} builds &bull; {blueprint.category}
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
                    &bull; {item}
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
                    &bull; {tip}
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
  simpleState: {
    minHeight: "calc(100vh - 4rem)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    background: colors.background,
    color: colors.text,
    fontFamily: fonts.primary,
  },
  stateTitle: {
    margin: "0 0 0.5rem",
    fontWeight: fontWeights.semibold,
    fontSize: fontSizes.lg,
  },
  backLink: {
    color: colors.primary,
    textDecoration: "none",
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold,
  },
  contentSection: {
    width: "100%",
    padding: "1.2rem 0 2.5rem",
  },
  contentInner: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 2.5rem",
  },
  header: {
    border: `1px solid ${colors.border}`,
    borderRadius: "1rem",
    padding: "1rem",
    marginBottom: "0.9rem",
  },
  headerGrid: {
    display: "grid",
    gap: "0.8rem",
    gridTemplateColumns: "1.2fr 1fr",
    alignItems: "center",
  },
  title: {
    margin: "0 0 0.35rem",
    color: colors.text,
    fontSize: "1.7rem",
    lineHeight: 1.1,
    fontWeight: fontWeights.bold,
    letterSpacing: "-0.02em",
  },
  description: {
    margin: "0 0 0.6rem",
    color: colors.textDark,
    fontSize: fontSizes.sm,
    lineHeight: 1.5,
  },
  headerMeta: {
    margin: 0,
    color: colors.primaryDark,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.semibold,
  },
  headerImage: {
    width: "100%",
    height: "13.75rem",
    borderRadius: "0.75rem",
    backgroundSize: "cover",
    backgroundPosition: "center",
  },
  bodyGrid: {
    display: "grid",
    gridTemplateColumns: "20rem minmax(0, 1fr)",
    gap: "0.8rem",
    alignItems: "start",
  },
  aside: {
    position: "sticky",
    top: "4.5rem",
    display: "grid",
    gap: "0.6rem",
  },
  asideCard: {
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "0.75rem",
    boxShadow: "0 0.5rem 1.125rem rgba(16, 40, 28, 0.08)",
    padding: "0.75rem",
  },
  asideTitle: {
    margin: "0 0 0.5rem",
    color: colors.text,
    fontWeight: fontWeights.semibold,
    fontSize: fontSizes.base,
  },
  asideText: {
    margin: "0 0 0.35rem",
    color: colors.textMuted,
    fontSize: fontSizes.xs,
    lineHeight: 1.4,
  },
  progressText: {
    margin: "0 0 0.35rem",
    color: colors.primary,
    fontWeight: fontWeights.bold,
    fontSize: fontSizes.lg,
  },
  wizardCard: {
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "0.875rem",
    boxShadow: "0 0.625rem 1.5rem rgba(16, 40, 28, 0.08)",
    overflow: "hidden",
    padding: "0.75rem",
  },
  stepImage: {
    width: "100%",
    height: "20rem",
    borderRadius: "0.75rem",
    backgroundSize: "cover",
    backgroundPosition: "center",
  },
  dotRow: {
    display: "flex",
    justifyContent: "center",
    gap: "0.5rem",
    padding: "0.6rem 0 0.25rem",
  },
  dot: (index, current) => ({
    width: index === current ? "1.125rem" : "0.625rem",
    height: "0.625rem",
    borderRadius: "999px",
    background: index <= current ? colors.primary : "#d4dfd9",
    transition: "all 150ms ease",
  }),
  stepBody: {
    padding: "0.5rem 0.25rem",
  },
  wizardTitle: {
    margin: "0 0 0.5rem",
    color: colors.text,
    fontSize: "1.2rem",
    fontWeight: fontWeights.semibold,
  },
  wizardText: {
    margin: 0,
    color: colors.textMuted,
    fontSize: fontSizes.sm,
    lineHeight: 1.55,
  },
  stepActions: {
    display: "flex",
    justifyContent: "space-between",
    gap: "0.6rem",
    paddingTop: "0.5rem",
  },
  successBadge: {
    margin: "0 0 0.5rem",
    display: "inline-block",
    color: colors.primary,
    background: "#dff3e8",
    borderRadius: "999px",
    fontWeight: fontWeights.bold,
    fontSize: fontSizes.xs,
    padding: "0.3rem 0.6rem",
  },
  uploadRow: {
    display: "grid",
    gap: "0.6rem",
    gridTemplateColumns: "repeat(auto-fit, minmax(11rem, 1fr))",
    marginBottom: "0.6rem",
  },
  uploadBox: {
    border: `1px dashed ${colors.border}`,
    borderRadius: "0.625rem",
    minHeight: "6.25rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: colors.textMuted,
    fontSize: fontSizes.sm,
    background: "#f8fcfa",
  },
  captionInput: {
    width: "100%",
    minHeight: "5.5rem",
    border: `1px solid ${colors.border}`,
    borderRadius: "0.625rem",
    padding: "0.6rem",
    boxSizing: "border-box",
    resize: "vertical",
    fontFamily: fonts.primary,
    marginBottom: "0.5rem",
    fontSize: fontSizes.sm,
  },
  ecoPreview: {
    margin: "0 0 0.6rem",
    color: colors.primary,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold,
  },
  primaryButton: {
    border: "none",
    borderRadius: "0.625rem",
    padding: "0.6rem 0.75rem",
    background: colors.primary,
    color: colors.white,
    fontWeight: fontWeights.bold,
    cursor: "pointer",
    fontSize: fontSizes.sm,
    fontFamily: fonts.primary,
  },
  secondaryButton: {
    border: `1px solid ${colors.border}`,
    borderRadius: "0.625rem",
    padding: "0.6rem 0.75rem",
    background: "#f7fbf9",
    color: colors.textDark,
    fontWeight: fontWeights.semibold,
    cursor: "pointer",
    fontSize: fontSizes.sm,
    fontFamily: fonts.primary,
  },
};

export default BlueprintDetailPage;

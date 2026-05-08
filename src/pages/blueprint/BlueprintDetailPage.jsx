import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchAllBlueprints, fetchBlueprintById } from "../../api";
import { colors } from "../../assets/palette";
import { fonts, fontSizes, fontWeights, typographyPresets } from "../../assets/fonts";
import { blockTheme, createButtonStyle } from "../../assets/styleHelpers";
import Breadcrumb from "../../components/layout/Breadcrumb";

function BlueprintDetailPage() {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [blueprint, setBlueprint] = useState(null);
  const [related, setRelated] = useState([]);
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setBlueprint(null);
    setRelated([]);
    setStepIndex(0);

    fetchBlueprintById(id)
      .then((result) => {
        if (!mounted) return;
        setBlueprint(result);
        setLoading(false);

        const firstMaterials = result?.materials?.slice(0, 2).join(",") || "";
        if (firstMaterials) {
          fetchAllBlueprints({ materials: firstMaterials })
            .then((items) => {
              if (mounted) {
                setRelated(items.filter((item) => item.id !== result.id).slice(0, 3));
              }
            })
            .catch(() => {
              if (mounted) setRelated([]);
            });
        }
      })
      .catch(() => {
        if (!mounted) return;
        setBlueprint(null);
        setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [id]);

  const isNative = blueprint?.instructionsMode === "native";
  const currentStep = blueprint?.steps?.[stepIndex];
  const sourceHost = useMemo(() => {
    if (!blueprint?.sourceUrl) return "";
    try {
      return new URL(blueprint.sourceUrl).hostname.replace(/^www\./, "");
    } catch {
      return blueprint.sourceName;
    }
  }, [blueprint]);

  if (loading) {
    return <main style={styles.simpleState}>Loading blueprint...</main>;
  }

  if (!blueprint) {
    return (
      <main style={styles.simpleState}>
        <p style={styles.stateTitle}>Blueprint not found.</p>
        <Link to="/blueprints" style={styles.backLink}>
          Back to blueprint finder
        </Link>
      </main>
    );
  }

  return (
    <main style={styles.page}>
      <Breadcrumb
        items={[
          { label: "Home", path: "/" },
          { label: "Blueprints", path: "/blueprints" },
          { label: blueprint.title },
        ]}
      />

      <section style={styles.hero}>
        <div className="rc-blueprint-detail-hero" style={styles.heroGrid}>
          <div>
            <span style={styles.sourceBadge}>{blueprint.sourceName}</span>
            <h1 style={styles.title}>{blueprint.title}</h1>
            <p style={styles.summary}>{blueprint.summary}</p>
            <div style={styles.metaGrid}>
              <span>{blueprint.category}</span>
              <span>{blueprint.difficulty}</span>
              <span>{blueprint.time}</span>
              <span>{isNative ? "ReCraft steps" : "External tutorial"}</span>
            </div>
            <div style={styles.heroActions}>
              {blueprint.sourceUrl ? (
                <a href={blueprint.sourceUrl} target="_blank" rel="noreferrer" style={styles.primaryLink}>
                  Open Source Tutorial
                </a>
              ) : null}
              <Link to={`/blueprints?materials=${encodeURIComponent(blueprint.materials.join(","))}`} style={styles.secondaryLink}>
                Find Similar
              </Link>
            </div>
          </div>
          <img src={blueprint.thumbnailUrl} alt={blueprint.title} style={styles.heroImage} />
        </div>
      </section>

      <section style={styles.contentSection}>
        <div className="rc-blueprint-detail-grid" style={styles.contentGrid}>
          <aside className="rc-blueprint-detail-aside" style={styles.aside}>
            <InfoCard title="Materials" items={blueprint.materials} />
            <InfoCard title="Tools" items={blueprint.tools} />
            <InfoCard title="Safety Notes" items={blueprint.safetyNotes} />
          </aside>

          <div style={styles.mainColumn}>
            <article style={styles.panel}>
              <span style={styles.sectionTag}>RECRAFT SUMMARY</span>
              <h2 style={styles.panelTitle}>What this blueprint is good for</h2>
              <p style={styles.bodyText}>{blueprint.summary}</p>
              <div style={styles.tagWrap}>
                {blueprint.tags.map((tag) => (
                  <span key={tag} style={styles.tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </article>

            <article style={styles.panel}>
              <span style={styles.sectionTag}>SOURCE ATTRIBUTION</span>
              <h2 style={styles.panelTitle}>{isNative ? "Native ReCraft blueprint" : "Metadata-only external source"}</h2>
              {isNative ? (
                <p style={styles.bodyText}>
                  This is an original ReCraft sample, so local steps can be shown here.
                </p>
              ) : (
                <p style={styles.bodyText}>
                  ReCraft stores only searchable metadata and an original summary for this result. Full instructions stay with{" "}
                  <strong>{blueprint.sourceName}</strong>{sourceHost ? ` at ${sourceHost}` : ""}.
                </p>
              )}
              <p style={styles.licenseText}>{blueprint.sourceLicense}</p>
            </article>

            {isNative ? (
              <article style={styles.panel}>
                <span style={styles.sectionTag}>LOCAL STEPS</span>
                <h2 style={styles.panelTitle}>{currentStep?.title}</h2>
                <p style={styles.bodyText}>{currentStep?.description}</p>
                <div style={styles.stepActions}>
                  <button
                    type="button"
                    style={styles.stepButton}
                    onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
                    disabled={stepIndex === 0}
                  >
                    Back
                  </button>
                  <span style={styles.stepCount}>
                    {stepIndex + 1} / {blueprint.steps.length}
                  </span>
                  <button
                    type="button"
                    style={styles.stepButton}
                    onClick={() => setStepIndex((prev) => Math.min(blueprint.steps.length - 1, prev + 1))}
                    disabled={stepIndex === blueprint.steps.length - 1}
                  >
                    Next
                  </button>
                </div>
              </article>
            ) : (
              <article style={styles.panelStrong}>
                <span style={styles.sectionTag}>NEXT ACTION</span>
                <h2 style={styles.panelTitle}>Open the original tutorial</h2>
                <p style={styles.bodyText}>
                  This result is designed for discovery and comparison. Use the source link for the full maker tutorial,
                  photos, measurements, and comments.
                </p>
                {blueprint.sourceUrl ? (
                  <a href={blueprint.sourceUrl} target="_blank" rel="noreferrer" style={styles.primaryLink}>
                    Open Source Tutorial
                  </a>
                ) : null}
              </article>
            )}

            {related.length > 0 ? (
              <section style={styles.relatedSection}>
                <div style={styles.relatedHeader}>
                  <span style={styles.sectionTag}>RELATED BLUEPRINTS</span>
                  <h2 style={styles.panelTitle}>More ideas from similar materials</h2>
                </div>
                <div style={styles.relatedGrid}>
                  {related.map((item) => (
                    <Link key={item.id} to={`/blueprint/${item.id}`} style={styles.relatedCard}>
                      <img src={item.thumbnailUrl} alt={item.title} style={styles.relatedImage} />
                      <div style={styles.relatedBody}>
                        <span style={styles.relatedSource}>{item.sourceName}</span>
                        <h3 style={styles.relatedTitle}>{item.title}</h3>
                        <p style={styles.relatedText}>{item.difficulty} / {item.time}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            ) : null}
          </div>
        </div>
      </section>
    </main>
  );
}

function InfoCard({ title, items }) {
  return (
    <article style={styles.infoCard}>
      <h2 style={styles.infoTitle}>{title}</h2>
      {items && items.length ? (
        items.map((item) => (
          <p key={item} style={styles.infoItem}>
            {item}
          </p>
        ))
      ) : (
        <p style={styles.infoItem}>Open the source for exact details.</p>
      )}
    </article>
  );
}

const styles = {
  page: {
    minHeight: "calc(100vh - 56px)",
    background: colors.background,
    fontFamily: fonts.primary,
  },
  simpleState: {
    minHeight: "calc(100vh - 56px)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    background: colors.background,
    color: colors.text,
    fontFamily: fonts.primary,
  },
  stateTitle: {
    margin: "0 0 8px",
    fontWeight: fontWeights.bold,
    fontSize: fontSizes.lg,
  },
  backLink: {
    ...createButtonStyle("ghost"),
    color: colors.textDark,
    textDecoration: "none",
  },
  hero: {
    background: colors.card,
    borderBottom: blockTheme.border,
  },
  heroGrid: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "30px 40px",
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) 360px",
    gap: "22px",
    alignItems: "center",
  },
  sourceBadge: {
    ...typographyPresets.badge,
    background: colors.mintSoft,
    color: colors.brandDeep,
    border: blockTheme.borderSoft,
    marginBottom: "12px",
  },
  title: {
    ...typographyPresets.heroTitle,
    margin: "0 0 12px",
    fontSize: "2.6rem",
  },
  summary: {
    ...typographyPresets.bodyText,
    margin: "0 0 14px",
    maxWidth: "700px",
    fontSize: fontSizes.base,
  },
  metaGrid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    marginBottom: "18px",
  },
  heroActions: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
  },
  primaryLink: {
    ...createButtonStyle("primary"),
    color: colors.white,
    textDecoration: "none",
  },
  secondaryLink: {
    ...createButtonStyle("ghost"),
    color: colors.textDark,
    textDecoration: "none",
  },
  heroImage: {
    width: "100%",
    height: "240px",
    objectFit: "cover",
    border: blockTheme.border,
    boxShadow: blockTheme.shadow,
    background: colors.panel,
  },
  contentSection: {
    padding: "20px 0 44px",
  },
  contentGrid: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 40px",
    display: "grid",
    gridTemplateColumns: "260px minmax(0, 1fr)",
    gap: "16px",
    alignItems: "start",
  },
  aside: {
    position: "sticky",
    top: "72px",
    display: "grid",
    gap: "12px",
  },
  infoCard: {
    background: colors.panel,
    border: blockTheme.border,
    boxShadow: blockTheme.shadowSmall,
    padding: "12px",
  },
  infoTitle: {
    ...typographyPresets.cardTitle,
    margin: "0 0 8px",
  },
  infoItem: {
    margin: "0 0 6px",
    color: colors.textMuted,
    fontSize: fontSizes.xs,
    lineHeight: 1.35,
  },
  mainColumn: {
    display: "grid",
    gap: "14px",
    minWidth: 0,
  },
  panel: {
    background: colors.card,
    border: blockTheme.border,
    boxShadow: blockTheme.shadow,
    padding: "16px",
  },
  panelStrong: {
    background: colors.mintSoft,
    border: blockTheme.border,
    boxShadow: blockTheme.shadow,
    padding: "16px",
  },
  sectionTag: {
    ...typographyPresets.sectionTag,
    display: "block",
    marginBottom: "6px",
  },
  panelTitle: {
    ...typographyPresets.sectionTitle,
    margin: "0 0 8px",
    fontSize: "1.45rem",
  },
  bodyText: {
    ...typographyPresets.bodyText,
    margin: "0 0 12px",
  },
  tagWrap: {
    display: "flex",
    flexWrap: "wrap",
    gap: "7px",
  },
  tag: {
    border: blockTheme.borderSoft,
    background: colors.backgroundLight,
    color: colors.textDark,
    padding: "4px 7px",
    fontSize: fontSizes.xxs,
    fontWeight: fontWeights.bold,
  },
  licenseText: {
    margin: 0,
    color: colors.textLight,
    fontSize: fontSizes.xs,
    lineHeight: 1.45,
  },
  stepActions: {
    display: "grid",
    gridTemplateColumns: "1fr auto 1fr",
    gap: "10px",
    alignItems: "center",
  },
  stepButton: {
    ...createButtonStyle("ghost"),
  },
  stepCount: {
    color: colors.textDark,
    fontFamily: fonts.display,
    fontWeight: fontWeights.bold,
    fontSize: fontSizes.xs,
  },
  relatedSection: {
    marginTop: "6px",
  },
  relatedHeader: {
    marginBottom: "10px",
  },
  relatedGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
    gap: "12px",
  },
  relatedCard: {
    background: colors.card,
    border: blockTheme.border,
    boxShadow: blockTheme.shadowSmall,
    color: colors.textDark,
    textDecoration: "none",
    overflow: "hidden",
  },
  relatedImage: {
    width: "100%",
    height: "110px",
    objectFit: "cover",
    borderBottom: blockTheme.border,
  },
  relatedBody: {
    padding: "10px",
  },
  relatedSource: {
    ...typographyPresets.cardTag,
  },
  relatedTitle: {
    ...typographyPresets.cardTitle,
    margin: "4px 0",
  },
  relatedText: {
    margin: 0,
    color: colors.textMuted,
    fontSize: fontSizes.xs,
  },
};

export default BlueprintDetailPage;

import React from "react";
import { Link } from "react-router-dom";
import { colors } from "../../assets/palette";
import { fonts, fontSizes, fontWeights, typographyPresets } from "../../assets/fonts";
import { blockTheme, createButtonStyle } from "../../assets/styleHelpers";
import heroImage from "../../assets/images/hero-voxel-recraft.png";

const TRANSITION_FAST = "150ms ease";

function FeaturedBlueprintsSection({ blueprints }) {
  if (!blueprints || blueprints.length === 0) {
    return (
      <section style={styles.section}>
        <div style={styles.inner}>
          <span style={styles.sectionTag}>CURATED BLUEPRINTS</span>
          <h2 style={styles.sectionTitle}>Start with useful matches</h2>
          <p style={styles.emptyText}>No featured blueprints yet.</p>
        </div>
      </section>
    );
  }

  return (
    <section style={styles.sectionAlt}>
      <div style={styles.inner}>
        <div style={styles.sectionHeader}>
          <div>
            <span style={styles.sectionTag}>CURATED BLUEPRINTS</span>
            <h2 style={styles.sectionTitle}>Start with useful matches</h2>
            <p style={styles.sectionSub}>External-source metadata, ReCraft summaries, and direct source links</p>
          </div>
          <Link to="/blueprints" style={styles.viewAllLink}>
            View all
          </Link>
        </div>
        <div style={styles.grid}>
          {blueprints.map((item) => (
            <article key={item.id} style={styles.card}>
              <img
                src={item.thumbnailUrl || item.image || heroImage}
                alt={item.title}
                style={styles.cardImage}
              />
              <div style={styles.cardBody}>
                <div style={styles.cardTag}>{item.sourceName || "ReCraft"}</div>
                <h3 style={styles.cardName}>{item.title}</h3>
                <p style={styles.cardSummary}>{item.materialsText || item.materials}</p>
                <div style={styles.cardMeta}>
                  <span>{item.time || `${item.estimatedTimeMinutes} min`}</span>
                  <span style={styles.difficulty}>{item.difficulty}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    width: "100%",
    padding: "44px 0",
  },
  sectionAlt: {
    width: "100%",
    background: colors.card,
    padding: "44px 0",
  },
  inner: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 40px",
  },
  sectionHeader: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: "26px",
    flexWrap: "wrap",
    gap: "12px",
  },
  sectionTag: {
    ...typographyPresets.sectionTag,
    display: "block",
    marginBottom: "6px",
  },
  sectionTitle: {
    ...typographyPresets.sectionTitle,
    margin: "0 0 6px",
  },
  sectionSub: {
    ...typographyPresets.sectionSub,
    margin: 0,
  },
  viewAllLink: {
    ...createButtonStyle("ghost"),
    color: colors.primary,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.bold,
    textDecoration: "none",
    fontFamily: fonts.primary,
    transition: `color ${TRANSITION_FAST}`,
  },
  grid: {
    display: "grid",
    gap: "14px",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
  },
  card: {
    background: colors.panel,
    border: blockTheme.border,
    borderRadius: blockTheme.radius,
    boxShadow: blockTheme.shadow,
    overflow: "hidden",
    transition: `box-shadow ${TRANSITION_FAST}, transform ${TRANSITION_FAST}`,
  },
  cardImage: {
    width: "100%",
    height: "160px",
    objectFit: "cover",
    display: "block",
  },
  cardBody: {
    padding: "12px",
  },
  cardTag: {
    ...typographyPresets.cardTag,
    marginBottom: "4px",
  },
  cardName: {
    ...typographyPresets.cardTitle,
    margin: "0 0 4px",
  },
  cardSummary: {
    minHeight: "34px",
    margin: "0 0 6px",
    color: colors.textMuted,
    fontSize: fontSizes.xs,
    lineHeight: 1.4,
    fontFamily: fonts.primary,
  },
  cardMeta: {
    fontSize: fontSizes.xs,
    color: colors.textLight,
    display: "flex",
    gap: "8px",
    alignItems: "center",
    fontFamily: fonts.primary,
  },
  difficulty: {
    padding: "2px 7px",
    borderRadius: "10px",
    fontSize: fontSizes.xxs,
    fontWeight: fontWeights.semibold,
    background: colors.mintSoft,
    color: colors.brandDeep,
    fontFamily: fonts.primary,
  },
  emptyText: {
    color: colors.textLight,
    fontSize: fontSizes.sm,
    fontFamily: fonts.primary,
  },
};

export default FeaturedBlueprintsSection;

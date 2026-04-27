import React from "react";
import { colors } from "../../assets/palette";
import { fonts, fontSizes, fontWeights } from "../../assets/fonts";

function PlaceholderPage({ title, subtitle, children }) {
  return (
    <main style={styles.page}>
      <div style={styles.card}>
        <p style={styles.badge}>Phase 1 In Progress</p>
        <h1 style={styles.title}>{title}</h1>
        <p style={styles.subtitle}>{subtitle}</p>
        {children}
      </div>
    </main>
  );
}

const styles = {
  page: {
    minHeight: "calc(100vh - 58px)",
    background: colors.background,
    padding: "32px 8vw"
  },
  card: {
    maxWidth: "780px",
    background: colors.card,
    border: `1px solid ${colors.border}`,
    borderRadius: "16px",
    padding: "24px",
    boxShadow: "0 8px 24px rgba(16, 40, 28, 0.08)",
    fontFamily: fonts.primary
  },
  badge: {
    display: "inline-block",
    margin: 0,
    marginBottom: "10px",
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
    fontSize: fontSizes["4xl"],
    lineHeight: 1.1,
    color: colors.text,
    fontWeight: fontWeights.bold,
    fontFamily: fonts.primary
  },
  subtitle: {
    margin: 0,
    color: colors.textMuted,
    fontSize: fontSizes.base,
    fontFamily: fonts.primary
  }
};

export default PlaceholderPage;

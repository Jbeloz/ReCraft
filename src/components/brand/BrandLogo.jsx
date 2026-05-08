import React from "react";
import { colors } from "../../assets/palette";

const SIZE_STYLES = {
  nav: {
    fontSize: "2.45rem",
    padding: "10px 4px 8px",
  },
  auth: {
    fontSize: "2.35rem",
    padding: "0 0 8px",
  },
  footer: {
    fontSize: "2.15rem",
    padding: "0 0 8px",
  },
};

function BrandLogo({ size = "nav", style, className = "" }) {
  return (
    <span
      className={`rc-brand-logo-mark ${className}`.trim()}
      style={{
        ...styles.logo,
        ...(SIZE_STYLES[size] || SIZE_STYLES.nav),
        ...style,
      }}
    >
      <span style={styles.re}>RE</span>
      <span style={styles.craft}>CRAFT</span>
    </span>
  );
}

const styles = {
  logo: {
    display: "inline-flex",
    alignItems: "center",
    color: colors.card,
    fontFamily: `"UpheavalTTBRK", var(--rc-display)`,
    fontWeight: 400,
    lineHeight: 0.72,
    letterSpacing: 0,
    textTransform: "uppercase",
    WebkitTextStroke: `0.75px ${colors.borderDark}`,
    textShadow:
      `1px 0 0 ${colors.borderDark}, -1px 0 0 ${colors.borderDark}, 0 1px 0 ${colors.borderDark}, 0 -1px 0 ${colors.borderDark}, 3px 3px 0 #6d3f08`,
    fontKerning: "none",
    WebkitFontSmoothing: "none",
  },
  re: {
    display: "inline-block",
    color: "#fffaf0",
  },
  craft: {
    display: "inline-block",
    color: colors.mint,
  },
};

export default BrandLogo;

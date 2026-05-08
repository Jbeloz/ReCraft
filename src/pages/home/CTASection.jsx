import React from "react";
import { Link } from "react-router-dom";
import { colors } from "../../assets/palette";
import { fonts, fontSizes, fontWeights } from "../../assets/fonts";
import { blockTheme, createButtonStyle } from "../../assets/styleHelpers";

function CTASection() {
  return (
    <section style={styles.cta}>
      <div style={styles.inner}>
        <div style={styles.panel}>
          <span style={styles.kicker}>NEXT CRAFT</span>
          <h2 style={styles.title}>Ready to start upcycling?</h2>
          <p style={styles.text}>
            Scan what you have, match a blueprint, and turn spare materials into a finished build.
          </p>
          <Link to="/scan" style={styles.ctaButton}>
            Start Recrafting
          </Link>

          <div style={styles.statRow}>
            <div>
              <div style={styles.statNum}>12,400+</div>
              <div style={styles.statLabel}>Active crafters</div>
            </div>
            <div>
              <div style={styles.statNum}>3,800+</div>
              <div style={styles.statLabel}>Blueprints shared</div>
            </div>
            <div>
              <div style={styles.statNum}>98%</div>
              <div style={styles.statLabel}>Would recommend</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  cta: {
    background: colors.panelDark,
    width: "100%",
    padding: "48px 40px",
  },
  inner: {
    maxWidth: "1200px",
    margin: "0 auto",
  },
  panel: {
    background: colors.card,
    border: blockTheme.border,
    boxShadow: blockTheme.shadow,
    padding: "32px",
    textAlign: "center",
  },
  kicker: {
    display: "inline-block",
    marginBottom: "12px",
    color: colors.primaryDark,
    fontFamily: fonts.display,
    fontSize: fontSizes.xxs,
    fontWeight: fontWeights.bold,
  },
  title: {
    margin: "0 0 10px",
    color: colors.textDark,
    fontSize: fontSizes["3xl"],
    fontWeight: fontWeights.black,
    fontFamily: fonts.display,
  },
  text: {
    maxWidth: "620px",
    margin: "0 auto 20px",
    color: colors.textMuted,
    fontSize: fontSizes.sm,
    lineHeight: 1.6,
    fontFamily: fonts.primary,
  },
  ctaButton: {
    ...createButtonStyle("accent"),
    color: colors.white,
  },
  statRow: {
    display: "flex",
    gap: "40px",
    justifyContent: "center",
    flexWrap: "wrap",
    marginTop: "28px",
  },
  statNum: {
    fontSize: fontSizes["2xl"],
    fontWeight: fontWeights.black,
    color: colors.textDark,
    fontFamily: fonts.display,
  },
  statLabel: {
    fontSize: fontSizes.xs,
    color: colors.textMuted,
    marginTop: "2px",
    fontFamily: fonts.primary,
  },
};

export default CTASection;

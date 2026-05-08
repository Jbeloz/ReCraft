import React from "react";
import { colors } from "../../assets/palette";
import { fonts, fontSizes, fontWeights, typographyPresets } from "../../assets/fonts";
import { blockTheme } from "../../assets/styleHelpers";

const TESTIMONIALS = [
  {
    quote: "I had a pile of wine corks for years. Within 10 minutes I had a blueprint for a bath mat.",
    initials: "JL",
    name: "Jess L.",
    sub: "Textile Tech badge, Manila",
  },
  {
    quote: "The scan flow is fast. I pointed it at my pile of materials and got project ideas instantly.",
    initials: "MR",
    name: "Marco R.",
    sub: "Glass Guardian badge, Cebu",
  },
];

function TestimonialsSection() {
  return (
    <section style={styles.sectionAlt}>
      <div style={styles.inner}>
        <span style={styles.sectionTag}>COMMUNITY LOVE</span>
        <h2 style={styles.sectionTitle}>What crafters are saying</h2>
        <div style={styles.grid}>
          {TESTIMONIALS.map((item) => (
            <article key={item.name} style={styles.card}>
              <p style={styles.quote}>"{item.quote}"</p>
              <div style={styles.cardFoot}>
                <div style={styles.avatar}>{item.initials}</div>
                <div>
                  <div style={styles.authorName}>{item.name}</div>
                  <div style={styles.authorSub}>{item.sub}</div>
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
  sectionAlt: {
    width: "100%",
    background: colors.backgroundLight,
    padding: "44px 0",
  },
  inner: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 40px",
  },
  sectionTag: {
    ...typographyPresets.sectionTag,
    display: "block",
    marginBottom: "6px",
  },
  sectionTitle: {
    ...typographyPresets.sectionTitle,
    margin: "0 0 26px",
  },
  grid: {
    display: "grid",
    gap: "14px",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
  },
  card: {
    background: colors.card,
    border: blockTheme.border,
    borderRadius: blockTheme.radius,
    boxShadow: blockTheme.shadow,
    padding: "16px",
  },
  quote: {
    margin: "0 0 12px",
    color: colors.textDark,
    fontSize: fontSizes.xs,
    lineHeight: 1.7,
    fontStyle: "italic",
    fontFamily: fonts.primary,
  },
  cardFoot: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  avatar: {
    width: "30px",
    height: "30px",
    borderRadius: blockTheme.radius,
    border: blockTheme.borderSoft,
    background: colors.mint,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    color: colors.brandDeep,
    flexShrink: 0,
    fontFamily: fonts.primary,
  },
  authorName: {
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    color: colors.black,
    fontFamily: fonts.primary,
  },
  authorSub: {
    fontSize: fontSizes.xxs,
    color: colors.textLight,
    fontFamily: fonts.primary,
  },
};

export default TestimonialsSection;

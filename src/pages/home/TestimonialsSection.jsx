import React from "react";
import { fonts, fontSizes, fontWeights, typographyPresets } from "../../assets/fonts";

const TESTIMONIALS = [
  {
    quote: "I had a pile of wine corks for years. Within 10 minutes I had a blueprint for a bath mat — came out amazing.",
    initials: "JL",
    name: "Jess L.",
    sub: "Textile Tech badge · Manila",
  },
  {
    quote: "The scan feature is wild. Just pointed at my pile of stuff and it gave me 6 project ideas instantly. Already at 800 Eco-Points!",
    initials: "MR",
    name: "Marco R.",
    sub: "Glass Guardian badge · Cebu",
  },
];

function TestimonialsSection() {
  return (
    <section style={styles.sectionAlt}>
      <div style={styles.inner}>
        <span style={styles.sectionTag}>COMMUNITY LOVE</span>
        <h2 style={styles.sectionTitle}>What crafters are saying</h2>
        <div style={styles.grid}>
          {TESTIMONIALS.map((item, index) => (
            <article key={index} style={styles.card}>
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
    background: "#fff",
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
    background: "#fff",
    border: "0.5px solid #d4ede1",
    borderRadius: "14px",
    padding: "16px",
  },
  quote: {
    margin: "0 0 12px",
    color: "#333",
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
    borderRadius: "50%",
    background: "#9FE1CB",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    color: "#085041",
    flexShrink: 0,
    fontFamily: fonts.primary,
  },
  authorName: {
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    color: "#1a1a1a",
    fontFamily: fonts.primary,
  },
  authorSub: {
    fontSize: fontSizes.xxs,
    color: "#888",
    fontFamily: fonts.primary,
  },
};

export default TestimonialsSection;

import React from "react";
import { fonts, fontSizes, fontWeights, typographyPresets } from "../../assets/fonts";
import step1Img from "../../assets/images/step-1.png";
import step2Img from "../../assets/images/step-2.png";
import step3Img from "../../assets/images/step-3.png";

const STEP_IMAGES = [step1Img, step2Img, step3Img];

const STEPS = [
  { number: "1", title: "Scan your materials", desc: "Point your camera or type what you have. Our AI instantly identifies each item and its upcycling potential." },
  { number: "2", title: "Follow AI blueprints", desc: "Get step-by-step guides matched to exactly what you have. No store runs, no extra tools required." },
  { number: "3", title: "Earn badges & Eco-Points", desc: "Every completed project earns you points and unlocks collector badges." },
];

function HowItWorksSection() {
  return (
    <section style={styles.section}>
      <div style={styles.inner}>
        <span style={styles.sectionTag}>HOW IT WORKS</span>
        <h2 style={styles.sectionTitle}>3 steps to your next creation</h2>
        <p style={styles.sectionSub}>No experience needed — just the stuff in your house</p>
        <div style={styles.grid}>
          {STEPS.map((step, index) => (
            <article key={step.number} style={styles.card}>
              <img src={STEP_IMAGES[index]} alt={`Step ${step.number}`} style={styles.cardImage} />
              <div style={styles.cardBody}>
                <div style={styles.stepNum}>{step.number}</div>
                <h3 style={styles.stepTitle}>{step.title}</h3>
                <p style={styles.stepDesc}>{step.desc}</p>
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
    margin: "0 0 6px",
  },
  sectionSub: {
    ...typographyPresets.sectionSub,
    margin: "0 0 26px",
  },
  grid: {
    display: "grid",
    gap: "16px",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  },
  card: {
    background: "#fff",
    border: "0.5px solid #d4ede1",
    borderRadius: "14px",
    overflow: "hidden",
  },
  cardImage: {
    width: "100%",
    height: "180px",
    objectFit: "cover",
    display: "block",
  },
  cardBody: {
    padding: "20px",
  },
  stepNum: {
    width: "30px",
    height: "30px",
    borderRadius: "50%",
    background: "#9FE1CB",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.extrabold,
    color: "#085041",
    fontFamily: fonts.primary,
    marginBottom: "12px",
  },
  stepTitle: {
    margin: "0 0 5px",
    color: "#1a1a1a",
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.bold,
    fontFamily: fonts.primary,
  },
  stepDesc: {
    margin: 0,
    color: "#555",
    fontSize: fontSizes.xs,
    lineHeight: 1.6,
    fontFamily: fonts.primary,
  },
};

export default HowItWorksSection;

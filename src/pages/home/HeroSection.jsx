import React from "react";
import { Link } from "react-router-dom";
import { typographyPresets } from "../../assets/fonts";
import heroImage from "../../assets/images/hero-recycled.jpg";

const NAV_HEIGHT = "64px";
const TRANSITION_FAST = "150ms ease";

function HeroSection() {
  return (
    <section style={styles.hero}>
      <div style={styles.overlay} />
      <div style={styles.heroContent}>
        <div style={styles.heroCard}>
          <span style={styles.badge}>SUSTAINABLE CREATIVITY</span>
          <h1 style={styles.heroTitle}>Turn Trash Into Treasure</h1>
          <p style={styles.heroText}>
            Scan or type your materials and discover practical upcycling blueprints in seconds.
          </p>
          <div style={styles.heroActions}>
            <Link
              to="/scan"
              style={styles.primaryBtn}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#1e6649")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#2f7a57")}
            >
              Start Recrafting!
            </Link>
            <Link
              to="/blueprints"
              style={styles.secondaryBtn}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#eef5f1")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#ffffff")}
            >
              Browse Blueprints
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  hero: {
    minHeight: `calc(100vh - ${NAV_HEIGHT})`,
    backgroundImage: `url(${heroImage})`,
    backgroundPosition: "center",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    position: "relative",
    display: "flex",
    alignItems: "center",
    padding: "52px 8vw",
    width: "100%",
  },
  overlay: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(120deg, rgba(17, 45, 30, 0.55), rgba(17, 45, 30, 0.2))",
  },
  heroContent: {
    position: "relative",
    zIndex: 1,
    width: "100%",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  heroCard: {
    maxWidth: "620px",
    background: "rgba(244, 252, 247, 0.78)",
    border: "1px solid rgba(211, 233, 220, 0.9)",
    borderRadius: "18px",
    boxShadow: "0 14px 34px rgba(10, 30, 20, 0.2)",
    backdropFilter: "blur(6px)",
    WebkitBackdropFilter: "blur(6px)",
    padding: "32px",
  },
  badge: {
    ...typographyPresets.badge,
    margin: "0 0 14px",
    color: "#085041",
    background: "#9FE1CB",
  },
  heroTitle: {
    ...typographyPresets.heroTitle,
    margin: "0 0 14px",
  },
  heroText: {
    ...typographyPresets.bodyText,
    margin: "0 0 22px",
    maxWidth: "340px",
  },
  heroActions: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
  },
  primaryBtn: {
    ...typographyPresets.buttonPrimary,
    textDecoration: "none",
    background: "#f5a23c",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    transition: `background ${TRANSITION_FAST}`,
    display: "inline-block",
  },
  secondaryBtn: {
    ...typographyPresets.buttonOutline,
    textDecoration: "none",
    background: "transparent",
    color: "#1a1a1a",
    cursor: "pointer",
    transition: `background ${TRANSITION_FAST}`,
    display: "inline-block",
  },
};

export default HeroSection;

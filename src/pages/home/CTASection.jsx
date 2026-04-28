import React from "react";
import { Link } from "react-router-dom";
import { fonts, fontSizes, fontWeights } from "../../assets/fonts";
import heroImage from "../../assets/images/hero-recycled.jpg";

const TRANSITION_FAST = "150ms ease";

const CTA_CARDS = [
  {
    title: "Scan Material",
    subtitle: "Recognize & Start Upcycling",
    link: "/scan",
    primary: true,
  },
  {
    title: "Explore Community",
    subtitle: "Discover & Get Inspired",
    link: "/gallery",
    primary: false,
  },
];

function CTASection() {
  return (
    <section style={styles.cta}>
      <div style={styles.inner}>
        <h2 style={styles.title}>Ready to start upcycling?</h2>
        <p style={styles.text}>
          Join thousands of crafters turning everyday trash into something beautiful.
          <br />Free to start. No credit card needed.
        </p>
        <div style={styles.cardGrid}>
          {CTA_CARDS.map((card) => (
            <Link key={card.title} to={card.link} style={styles.cardLink}>
              <article
                style={{
                  ...styles.card,
                  ...(card.primary ? styles.cardPrimary : {}),
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 1rem 2rem rgba(0,0,0,0.25)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 0.5rem 1.5rem rgba(0,0,0,0.15)";
                }}
              >
                <img src={heroImage} alt={card.title} style={styles.cardImage} />
                <div style={styles.cardBody}>
                  <h3 style={styles.cardTitle}>{card.title}</h3>
                  <p style={styles.cardSubtitle}>{card.subtitle}</p>
                  <span style={styles.cardArrow}>→</span>
                </div>
              </article>
            </Link>
          ))}
        </div>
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
    </section>
  );
}

const styles = {
  cta: {
    background: "#1a2e1e",
    width: "100%",
  },
  inner: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "48px 40px",
    textAlign: "center",
  },
  title: {
    margin: "0 0 10px",
    color: "#fff",
    fontSize: fontSizes["3xl"],
    fontWeight: fontWeights.black,
    fontFamily: fonts.primary,
  },
  text: {
    margin: "0 0 32px",
    color: "#9FE1CB",
    fontSize: fontSizes.sm,
    lineHeight: 1.6,
    fontFamily: fonts.primary,
  },
  cardGrid: {
    display: "grid",
    gridTemplateColumns: "1.4fr 1fr",
    gap: "20px",
    marginBottom: "32px",
  },
  cardLink: {
    textDecoration: "none",
    display: "block",
  },
  card: {
    background: "#fff",
    borderRadius: "1rem",
    overflow: "hidden",
    boxShadow: "0 0.5rem 1.5rem rgba(0,0,0,0.15)",
    transition: `transform ${TRANSITION_FAST}, box-shadow ${TRANSITION_FAST}`,
  },
  cardPrimary: {
    minHeight: "240px",
  },
  cardImage: {
    width: "100%",
    height: "220px",
    objectFit: "cover",
    display: "block",
  },
  cardBody: {
    padding: "24px",
    textAlign: "left",
  },
  cardTitle: {
    margin: "0 0 6px",
    color: "#1a1a1a",
    fontSize: fontSizes.xl,
    fontWeight: fontWeights.bold,
    fontFamily: fonts.primary,
  },
  cardSubtitle: {
    margin: "0 0 12px",
    color: "#666",
    fontSize: fontSizes.sm,
    fontFamily: fonts.primary,
  },
  cardArrow: {
    color: "#f5a23c",
    fontSize: fontSizes.lg,
    fontWeight: fontWeights.bold,
  },
  statRow: {
    display: "flex",
    gap: "40px",
    justifyContent: "center",
    flexWrap: "wrap",
  },
  statNum: {
    fontSize: fontSizes["2xl"],
    fontWeight: fontWeights.black,
    color: "#fff",
    fontFamily: fonts.primary,
  },
  statLabel: {
    fontSize: fontSizes.xs,
    color: "#9FE1CB",
    marginTop: "2px",
    fontFamily: fonts.primary,
  },
};

export default CTASection;

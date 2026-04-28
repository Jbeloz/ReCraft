import React from "react";
import { Link } from "react-router-dom";
import { colors } from "../../assets/palette";
import { fonts, fontSizes, typographyPresets } from "../../assets/fonts";

const TRANSITION_FAST = "150ms ease";

const INPUT_CARDS = [
  {
    icon: "📝",
    title: "Type Materials",
    description: "Enter what you have and get blueprint matches instantly.",
    linkText: "Try text input",
    linkTo: "/scan",
  },
  {
    icon: "📷",
    title: "Scan Materials",
    description: "Use camera or file upload to auto-detect reusable materials.",
    linkText: "Open scanner",
    linkTo: "/scan",
  },
];

function InputSection() {
  return (
    <section style={styles.section}>
      <div style={styles.inner}>
        <span style={styles.sectionTag}>INPUT / SEARCH</span>
        <h2 style={styles.sectionTitle}>Choose your path</h2>
        <p style={styles.sectionSub}>Type in what you have or scan materials directly</p>
        <div style={styles.grid}>
          {INPUT_CARDS.map((card) => (
            <article
              key={card.title}
              style={styles.card}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow = "0 1.5rem 2.5rem rgba(47, 122, 87, 0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 0.5rem 1.5rem rgba(47, 122, 87, 0.08)";
              }}
            >
              <div style={styles.iconWrapper}>{card.icon}</div>
              <h3 style={styles.cardTitle}>{card.title}</h3>
              <p style={styles.cardText}>{card.description}</p>
              <Link
                to={card.linkTo}
                style={styles.button}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = colors.primaryDark;
                  e.currentTarget.style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = colors.primary;
                  e.currentTarget.style.color = "#fff";
                }}
              >
                {card.linkText}
              </Link>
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
    gap: "20px",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  },
  card: {
    background: "linear-gradient(145deg, #ffffff 0%, #f0f9f4 100%)",
    border: "0.5px solid #d4ede1",
    borderRadius: "1rem",
    padding: "2rem",
    textAlign: "center",
    transition: `box-shadow ${TRANSITION_FAST}, transform ${TRANSITION_FAST}`,
    boxShadow: "0 0.5rem 1.5rem rgba(47, 122, 87, 0.08)",
  },
  iconWrapper: {
    fontSize: "3.5rem",
    lineHeight: 1,
    marginBottom: "1.25rem",
  },
  cardTitle: {
    ...typographyPresets.cardTitle,
    margin: "0 0 0.6rem",
    fontSize: fontSizes.lg,
  },
  cardText: {
    margin: "0 0 1.5rem",
    color: colors.textMuted,
    fontSize: fontSizes.xs,
    lineHeight: 1.6,
    fontFamily: fonts.primary,
  },
  button: {
    ...typographyPresets.buttonPrimary,
    display: "inline-block",
    background: colors.primary,
    color: "#fff",
    textDecoration: "none",
    transition: `background ${TRANSITION_FAST}`,
  },
};

export default InputSection;

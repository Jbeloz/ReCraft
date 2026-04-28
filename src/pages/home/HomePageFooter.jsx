import React from "react";
import { fonts, fontSizes, fontWeights, typographyPresets, letterSpacing } from "../../assets/fonts";

const FOOTER_LINKS = [
  {
    heading: "EXPLORE",
    links: ["Gallery", "Blueprints", "Scan Materials", "Leaderboard"],
  },
  {
    heading: "ACCOUNT",
    links: ["Sign Up", "Log In", "My Profile", "My Badges"],
  },
  {
    heading: "LEGAL",
    links: ["Privacy Policy", "Terms of Service", "AI Moderation", "Contact Us"],
  },
];

function HomePageFooter() {
  return (
    <footer style={styles.footer}>
      <div style={styles.inner}>
        <div style={styles.footerTop}>
          <div>
            <div style={styles.brand}>Re<span style={styles.brandAccent}>Craft</span></div>
            <p style={styles.tagline}>Turning everyday trash into<br />something beautiful since 2024.</p>
          </div>
          {FOOTER_LINKS.map((col) => (
            <div key={col.heading}>
              <div style={styles.colTitle}>{col.heading}</div>
              <ul style={styles.linkList}>
                {col.links.map((link) => (
                  <li key={link}>
                    <span style={styles.link}>{link}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={styles.footerBottom}>
          <div style={styles.copy}>&copy; 2024 ReCraft. All rights reserved.</div>
          <div style={styles.legalLinks}>
            <span style={styles.legalLink}>Privacy</span>
            <span style={styles.legalLink}>Terms</span>
            <span style={styles.legalLink}>Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    background: "#111d14",
    width: "100%",
  },
  inner: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "32px 40px 20px",
  },
  footerTop: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr 1fr 1fr",
    gap: "32px",
    marginBottom: "24px",
  },
  brand: {
    fontSize: fontSizes.lg,
    fontWeight: fontWeights.extrabold,
    color: "#fff",
    fontFamily: fonts.primary,
  },
  brandAccent: {
    color: "#9FE1CB",
  },
  tagline: {
    fontSize: fontSizes.xs,
    color: "#5DCAA5",
    marginTop: "6px",
    lineHeight: 1.5,
    fontFamily: fonts.primary,
  },
  colTitle: {
    ...typographyPresets.sectionTag,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    color: "#9FE1CB",
    marginBottom: "10px",
    letterSpacing: letterSpacing.wider,
  },
  linkList: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  link: {
    fontSize: fontSizes.xs,
    color: "#6aab8a",
    textDecoration: "none",
    fontFamily: fonts.primary,
    display: "block",
    marginBottom: "7px",
  },
  footerBottom: {
    borderTop: "0.5px solid #1a3d22",
    paddingTop: "16px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "12px",
  },
  copy: {
    fontSize: fontSizes.xs,
    color: "#4a7a5a",
    fontFamily: fonts.primary,
  },
  legalLinks: {
    display: "flex",
    gap: "16px",
  },
  legalLink: {
    fontSize: fontSizes.xs,
    color: "#4a7a5a",
    textDecoration: "none",
    fontFamily: fonts.primary,
  },
};

export default HomePageFooter;

import React from "react";
import { colors } from "../../assets/palette";
import { fonts, fontSizes, fontWeights, typographyPresets, letterSpacing } from "../../assets/fonts";
import { blockTheme } from "../../assets/styleHelpers";
import BrandLogo from "../../components/brand/BrandLogo";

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
            <BrandLogo size="footer" />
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
    background: colors.panelDark,
    borderTop: blockTheme.border,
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
  tagline: {
    fontSize: fontSizes.xs,
    color: colors.primaryLight,
    marginTop: "6px",
    lineHeight: 1.5,
    fontFamily: fonts.primary,
  },
  colTitle: {
    ...typographyPresets.sectionTag,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    color: colors.mint,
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
    color: colors.primaryLight,
    textDecoration: "none",
    fontFamily: fonts.primary,
    display: "block",
    marginBottom: "7px",
  },
  footerBottom: {
    borderTop: `2px solid ${colors.primaryDark}`,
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

/**
 * ReCraft Font System
 * All font sizes are in rem units so they scale with the responsive body font-size.
 * 
 * Base font-size (desktop ≥1400px): 20px
 * - 0.5rem  = 10px at base
 * - 0.65rem = 13px at base
 * - 1rem    = 20px at base
 * 
 * On smaller screens the body shrinks, so all rem values scale down proportionally.
 */

export const fonts = {
  primary: "'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  system: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
  mono: "'Monaco', 'Courier New', monospace",
};

export const fontWeights = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
  black: 900,
};

/* rem values — scale with body font-size (20px desktop, 17px tablet, 15px mobile) */
export const fontSizes = {
  xxs: "0.6rem",   // 12px at base — micro labels, card tags
  xs: "0.7rem",    // 14px at base — section tags, badges, meta
  sm: "0.85rem",   // 17px at base — body text, nav links, buttons
  base: "1rem",    // 20px at base — default body, descriptions
  lg: "1.15rem",   // 23px at base — emphasis text, card titles
  xl: "1.3rem",    // 26px at base — small headers
  "2xl": "1.75rem",// 35px at base — section titles
  "3xl": "2.25rem",// 45px at base — CTA titles
  "4xl": "3rem",   // 60px at base — hero titles
};

export const lineHeights = {
  tight: 1.05,
  normal: 1.5,
  relaxed: 1.7,
};

export const letterSpacing = {
  tight: "-0.025em",
  normal: "0em",
  wide: "0.05em",
  wider: "0.08em",
};

export const typographyPresets = {
  heroTitle: {
    fontFamily: fonts.primary,
    fontSize: fontSizes["4xl"],
    fontWeight: fontWeights.black,
    lineHeight: lineHeights.tight,
    letterSpacing: letterSpacing.tight,
    color: "#1a1a1a",
  },
  sectionTitle: {
    fontFamily: fonts.primary,
    fontSize: fontSizes["2xl"],
    fontWeight: fontWeights.extrabold,
    lineHeight: lineHeights.tight,
    color: "#1a1a1a",
  },
  sectionTag: {
    fontFamily: fonts.primary,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    letterSpacing: letterSpacing.wider,
    textTransform: "uppercase",
    color: "#0F6E56",
  },
  sectionSub: {
    fontFamily: fonts.primary,
    fontSize: fontSizes.xs,
    color: "#666",
    lineHeight: lineHeights.normal,
  },
  cardTitle: {
    fontFamily: fonts.primary,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.bold,
    color: "#1a1a1a",
  },
  cardTag: {
    fontFamily: fonts.primary,
    fontSize: fontSizes.xxs,
    fontWeight: fontWeights.bold,
    letterSpacing: letterSpacing.wide,
    textTransform: "uppercase",
    color: "#0F6E56",
  },
  buttonPrimary: {
    fontFamily: fonts.primary,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.bold,
    borderRadius: "1.5rem",
    padding: "0.55rem 1.1rem",
  },
  buttonOutline: {
    fontFamily: fonts.primary,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.bold,
    borderRadius: "1.5rem",
    padding: "0.55rem 1.1rem",
    border: "2px solid #1a1a1a",
  },
  badge: {
    fontFamily: fonts.primary,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    letterSpacing: letterSpacing.wider,
    padding: "0.2rem 0.6rem",
    borderRadius: "1rem",
    display: "inline-block",
  },
  navLink: {
    fontFamily: fonts.primary,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
    color: "#444",
  },
  bodyText: {
    fontFamily: fonts.primary,
    fontSize: fontSizes.sm,
    color: "#444",
    lineHeight: lineHeights.relaxed,
  },
};

export default fonts;

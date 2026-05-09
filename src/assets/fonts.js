import { colors } from "./palette";

/**
 * ReCraft Block UI typography.
 * Headings use a local monospace display stack for a pixel-like feeling,
 * while body copy stays readable for a broad audience.
 */

export const fonts = {
  primary: "'Segoe UI', 'Trebuchet MS', Arial, sans-serif",
  display: "'Lucida Console', 'Courier New', monospace",
  system: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
  mono: "'Lucida Console', 'Courier New', monospace",
};

export const fontWeights = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
  black: 900,
};

export const fontSizes = {
  xxs: "0.625rem",
  xs: "0.75rem",
  sm: "0.875rem",
  base: "1rem",
  lg: "1.125rem",
  xl: "1.35rem",
  "2xl": "1.75rem",
  "3xl": "2.25rem",
  "4xl": "3rem",
};

export const lineHeights = {
  tight: 1.08,
  normal: 1.5,
  relaxed: 1.65,
};

export const letterSpacing = {
  tight: "0em",
  normal: "0em",
  wide: "0.02em",
  wider: "0.04em",
};

export const typographyPresets = {
  heroTitle: {
    fontFamily: fonts.display,
    fontSize: fontSizes["4xl"],
    fontWeight: fontWeights.black,
    lineHeight: lineHeights.tight,
    letterSpacing: letterSpacing.normal,
    color: colors.black,
    textTransform: "uppercase",
  },
  sectionTitle: {
    fontFamily: fonts.display,
    fontSize: fontSizes["2xl"],
    fontWeight: fontWeights.extrabold,
    lineHeight: lineHeights.tight,
    letterSpacing: letterSpacing.normal,
    color: colors.black,
    textTransform: "uppercase",
  },
  sectionTag: {
    fontFamily: fonts.display,
    fontSize: fontSizes.xxs,
    fontWeight: fontWeights.bold,
    letterSpacing: letterSpacing.wide,
    textTransform: "uppercase",
    color: colors.primaryDark,
  },
  sectionSub: {
    fontFamily: fonts.primary,
    fontSize: fontSizes.sm,
    color: colors.textMuted,
    lineHeight: lineHeights.normal,
  },
  cardTitle: {
    fontFamily: fonts.display,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.bold,
    color: colors.black,
    textTransform: "uppercase",
  },
  cardTag: {
    fontFamily: fonts.display,
    fontSize: fontSizes.xxs,
    fontWeight: fontWeights.bold,
    letterSpacing: letterSpacing.wide,
    textTransform: "uppercase",
    color: colors.primaryDark,
  },
  buttonPrimary: {
    fontFamily: fonts.display,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    borderRadius: "2px",
    padding: "0.7rem 1rem",
    textTransform: "uppercase",
  },
  buttonOutline: {
    fontFamily: fonts.display,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    borderRadius: "2px",
    padding: "0.7rem 1rem",
    border: `2px solid ${colors.borderDark}`,
    textTransform: "uppercase",
  },
  badge: {
    fontFamily: fonts.display,
    fontSize: fontSizes.xxs,
    fontWeight: fontWeights.bold,
    letterSpacing: letterSpacing.wide,
    padding: "0.35rem 0.55rem",
    borderRadius: "2px",
    display: "inline-block",
    textTransform: "uppercase",
  },
  navLink: {
    fontFamily: fonts.display,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    color: colors.textDark,
    textTransform: "uppercase",
  },
  bodyText: {
    fontFamily: fonts.primary,
    fontSize: fontSizes.sm,
    color: colors.textMuted,
    lineHeight: lineHeights.relaxed,
  },
};

export default fonts;

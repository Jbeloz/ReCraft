/**
 * ReCraft Font System
 * Centralized typography configuration using Poppins font family.
 * 
 * Poppins is a modern, geometric sans-serif font that works well for
 * web applications. It's available via Google Fonts and has multiple weights.
 * 
 * Usage:
 * import { fonts, fontSizes, fontWeights } from "@/assets/fonts";
 * 
 * In inline styles:
 * style={{ fontFamily: fonts.primary, fontSize: fontSizes.lg }}
 */

/**
 * Font Family Definitions
 * Using Poppins as the primary font (matches the app's design system)
 */
export const fonts = {
  // Primary font for all UI elements
  primary: "'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  
  // Fallback system fonts
  system: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
  
  // Monospace for code/technical content
  mono: "'Monaco', 'Courier New', monospace",
};

/**
 * Font Weight Constants
 * Standard weights available in Poppins
 */
export const fontWeights = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
};

/**
 * Font Size Scale
 * Follows a typographic scale for consistent sizing
 * Base: 16px (1rem)
 */
export const fontSizes = {
  xs: "12px",    // Small captions, tags
  sm: "14px",    // Small text, labels
  base: "16px",  // Body text (default)
  lg: "18px",    // Body emphasis, card titles
  xl: "20px",    // Section headers
  "2xl": "24px", // Page section headers
  "3xl": "28px", // Page titles
  "4xl": "32px", // Hero titles
  "5xl": "36px", // Banner headlines
};

/**
 * Line Height Scale
 * Ensures readable text with proper spacing
 */
export const lineHeights = {
  tight: 1.2,
  normal: 1.5,
  relaxed: 1.75,
  loose: 2,
};

/**
 * Letter Spacing
 * For fine-tuning text appearance
 */
export const letterSpacing = {
  tight: "-0.5px",
  normal: "0px",
  wide: "0.5px",
  wider: "1px",
};

/**
 * Typography Presets
 * Ready-to-use style combinations
 */
export const typographyPresets = {
  // Hero Title
  heroTitle: {
    fontFamily: fonts.primary,
    fontSize: fontSizes["4xl"],
    fontWeight: fontWeights.bold,
    lineHeight: lineHeights.tight,
    letterSpacing: letterSpacing.tight,
  },
  
  // Page Title
  pageTitle: {
    fontFamily: fonts.primary,
    fontSize: fontSizes["3xl"],
    fontWeight: fontWeights.bold,
    lineHeight: lineHeights.tight,
  },
  
  // Section Header
  sectionHeader: {
    fontFamily: fonts.primary,
    fontSize: fontSizes["2xl"],
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.normal,
  },
  
  // Card Title
  cardTitle: {
    fontFamily: fonts.primary,
    fontSize: fontSizes.xl,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.normal,
  },
  
  // Body Text
  bodyText: {
    fontFamily: fonts.primary,
    fontSize: fontSizes.base,
    fontWeight: fontWeights.regular,
    lineHeight: lineHeights.normal,
  },
  
  // Body Emphasis (Medium weight)
  bodyEmphasis: {
    fontFamily: fonts.primary,
    fontSize: fontSizes.base,
    fontWeight: fontWeights.medium,
    lineHeight: lineHeights.normal,
  },
  
  // Small Text
  smallText: {
    fontFamily: fonts.primary,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.regular,
    lineHeight: lineHeights.normal,
  },
  
  // Caption/Label
  caption: {
    fontFamily: fonts.primary,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.medium,
    lineHeight: lineHeights.tight,
    textTransform: "uppercase",
    letterSpacing: letterSpacing.wide,
  },
};

export default fonts;

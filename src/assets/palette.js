/**
 * ReCraft Color Palette System
 * Single source of truth for all colors used in the app.
 * 
 * Usage:
 * import { colors } from "@/assets/palette";
 * 
 * Then use in inline styles:
 * style={{ background: colors.primary }}
 */

export const colors = {
  // Primary Brand Color (Eco-Green)
  primary: "#2f7a57",
  primaryLight: "#52b883",
  primaryDark: "#1e6649",

  // Backgrounds
  background: "#eef5f1",
  backgroundLight: "#f7faf8",
  card: "#ffffff",

  // Text Colors
  text: "#1e6649",
  textDark: "#30443a",
  textMuted: "#42554b",
  textLight: "#676767",

  // Borders & Dividers
  border: "#dce8e1",
  borderLight: "#e8f0eb",

  // Neutral Grays
  white: "#ffffff",
  gray100: "#f5f5f5",
  gray200: "#e0e0e0",
  gray300: "#cccccc",
  gray500: "#999999",
  gray700: "#333333",
  black: "#09140f",

  // Status Colors
  success: "#4caf50",
  successBg: "#e8f5e9",
  error: "#f44336",
  errorBg: "#ffebee",
  warning: "#ff9800",
  warningBg: "#fff3e0",
  info: "#2196f3",
  infoBg: "#e3f2fd",

  // Accent Colors
  accent: "#2f7a57",
  accentSecondary: "#52b883",

  // Overlays
  overlay: "rgba(0, 0, 0, 0.3)",
  overlayStrong: "rgba(0, 0, 0, 0.5)",
  overlaySoft: "rgba(0, 0, 0, 0.1)",
};

/**
 * Theme Palette Export
 * For future dark mode support and theme switching
 */
export const themes = {
  light: colors,
  dark: {
    // Dark theme would go here in the future
    ...colors,
  },
};

/**
 * Quick Color Constants
 * Use these for specific UI elements
 */
export const buttonColors = {
  primary: colors.primary,
  secondary: colors.textMuted,
  success: colors.success,
  error: colors.error,
};

export const semanticColors = {
  link: colors.primary,
  linkVisited: colors.primaryDark,
  placeholderText: colors.textLight,
  disabled: colors.textMuted,
};

export default colors;

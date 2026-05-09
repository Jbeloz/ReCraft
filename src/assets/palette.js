/**
 * ReCraft Block UI palette.
 * The style is voxel-inspired and original to ReCraft: earthy, minimal,
 * high-contrast, and intentionally not tied to any game brand assets.
 */

export const colors = {
  // Core brand
  primary: "#2f7a4f",
  primaryLight: "#74b06c",
  primaryDark: "#1c4f35",
  brandDeep: "#123322",
  mint: "#a7d46f",
  mintSoft: "#e3edc2",
  warmAccent: "#c88a3a",
  warmAccentDark: "#9f6727",

  // Block surfaces
  background: "#d6d0aa",
  backgroundLight: "#ece6c8",
  card: "#f7f0d2",
  panel: "#ede3bd",
  panelDark: "#243b2a",

  // Text
  text: "#173522",
  textDark: "#102418",
  textMuted: "#405543",
  textLight: "#6a765a",

  // Borders and shadows
  border: "#6d5f3f",
  borderLight: "#a39163",
  borderDark: "#2b2418",

  // Neutral blocks
  white: "#ffffff",
  gray100: "#eee7cf",
  gray200: "#c9c0a2",
  gray300: "#9c947a",
  gray500: "#746d59",
  gray700: "#3d3a30",
  black: "#141914",

  // Status colors
  success: "#3f7f3a",
  successBg: "#dce9b5",
  error: "#a33d32",
  errorBg: "#f0c7b8",
  warning: "#b67d24",
  warningBg: "#f2dfa6",
  info: "#2f5f89",
  infoBg: "#c4d7df",

  // Accents
  accent: "#2f7a4f",
  accentSecondary: "#c88a3a",

  // Overlays
  overlay: "rgba(20, 25, 20, 0.36)",
  overlayStrong: "rgba(20, 25, 20, 0.64)",
  overlaySoft: "rgba(20, 25, 20, 0.14)",
};

export const themes = {
  light: colors,
  dark: {
    ...colors,
    background: "#172118",
    backgroundLight: "#243426",
    card: "#2d3b2a",
    panel: "#263321",
    text: "#f7f0d2",
    textDark: "#fff7da",
    textMuted: "#d0c795",
    textLight: "#aaa06e",
  },
};

export const buttonColors = {
  primary: colors.primary,
  secondary: colors.textMuted,
  success: colors.success,
  error: colors.error,
};

export const semanticColors = {
  link: colors.primaryDark,
  linkVisited: colors.primaryDark,
  placeholderText: colors.textLight,
  disabled: colors.textMuted,
};

export default colors;

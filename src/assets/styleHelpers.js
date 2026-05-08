import { colors } from "../assets/palette";
import { fonts, fontWeights, fontSizes } from "../assets/fonts";

const TRANSITION_FAST = "120ms steps(2, end)";

export const blockTheme = {
  radius: "2px",
  border: `2px solid ${colors.borderDark}`,
  borderSoft: `2px solid ${colors.border}`,
  shadow: `4px 4px 0 ${colors.borderDark}`,
  shadowSmall: `3px 3px 0 ${colors.borderDark}`,
  inset: `inset 0 -3px 0 ${colors.overlaySoft}`,
};

export function createButtonStyle(variant = "primary") {
  const base = {
    borderRadius: blockTheme.radius,
    padding: "0.7rem 1rem",
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
    fontFamily: fonts.display,
    cursor: "pointer",
    border: blockTheme.border,
    transition: `transform ${TRANSITION_FAST}, box-shadow ${TRANSITION_FAST}, background ${TRANSITION_FAST}`,
    textDecoration: "none",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    whiteSpace: "nowrap",
    textTransform: "uppercase",
    boxShadow: blockTheme.shadowSmall,
  };

  switch (variant) {
    case "primary":
      return {
        ...base,
        background: colors.primary,
        color: colors.white,
      };
    case "accent":
      return {
        ...base,
        background: colors.warmAccent,
        color: colors.white,
      };
    case "ghost":
      return {
        ...base,
        background: colors.card,
        color: colors.textDark,
      };
    case "danger":
      return {
        ...base,
        background: colors.errorBg,
        color: colors.error,
      };
    case "text":
      return {
        ...base,
        background: "transparent",
        color: colors.textDark,
        boxShadow: "none",
      };
    default:
      return base;
  }
}

export function createPanelStyle(surface = "card") {
  return {
    background: colors[surface] || colors.card,
    border: blockTheme.border,
    borderRadius: blockTheme.radius,
    boxShadow: blockTheme.shadow,
  };
}

export const focusRing = {
  outline: `3px solid ${colors.warmAccent}`,
  outlineOffset: "2px",
};

export const hoverLift = {
  transition: `transform ${TRANSITION_FAST}, box-shadow ${TRANSITION_FAST}`,
};

export function applyHoverLift(hover = true) {
  return hover
    ? {
        transform: "translate(-1px, -1px)",
        boxShadow: `5px 5px 0 ${colors.borderDark}`,
      }
    : {
        transform: "translate(0)",
        boxShadow: blockTheme.shadowSmall,
      };
}

const styleHelpers = {
  blockTheme,
  createButtonStyle,
  createPanelStyle,
  focusRing,
  hoverLift,
  applyHoverLift,
};

export default styleHelpers;

import { colors } from "../assets/palette";
import { fonts, fontWeights, fontSizes } from "../assets/fonts";

const TRANSITION_FAST = "150ms ease";
const BTN_RADIUS = "8px";

export function createButtonStyle(variant = "primary") {
  const base = {
    borderRadius: BTN_RADIUS,
    padding: "8px 16px",
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
    fontFamily: fonts.primary,
    cursor: "pointer",
    border: "none",
    transition: `all ${TRANSITION_FAST}`,
    textDecoration: "none",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    whiteSpace: "nowrap",
  };

  switch (variant) {
    case "primary":
      return {
        ...base,
        background: colors.primary,
        color: colors.white,
        fontWeight: fontWeights.semibold,
      };
    case "ghost":
      return {
        ...base,
        background: "transparent",
        color: colors.textDark,
        border: `1px solid ${colors.border}`,
      };
    case "danger":
      return {
        ...base,
        background: "transparent",
        color: colors.error,
        border: `1px solid ${colors.error}`,
      };
    case "text":
      return {
        ...base,
        background: "transparent",
        color: colors.textDark,
        padding: "6px 12px",
      };
    default:
      return base;
  }
}

export const focusRing = {
  outline: "none",
  boxShadow: `0 0 0 2px ${colors.background}, 0 0 0 4px ${colors.primary}`,
};

export const hoverLift = {
  transition: `transform ${TRANSITION_FAST}, box-shadow ${TRANSITION_FAST}`,
};

export function applyHoverLift(hover = true) {
  return hover
    ? {
        transform: "translateY(-1px)",
        boxShadow: `0 4px 12px ${colors.overlaySoft}`,
      }
    : {
        transform: "translateY(0)",
        boxShadow: "none",
      };
}

export default {
  createButtonStyle,
  focusRing,
  hoverLift,
  applyHoverLift,
};

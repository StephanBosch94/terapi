import { COLORS, RADIUS, SHADOWS, TRANSITIONS } from "./constants/ColorsConstatnts";

// Shared button recipes used by the styled button components.
const base = {
  fontWeight: 600,
  fontSize: "0.9375rem",
  lineHeight: "1.25rem",
  letterSpacing: "-0.005em",
  textTransform: "none",
  textDecoration: "none",
  whiteSpace: "nowrap",
  transition: TRANSITIONS.BASE,
  "&.Mui-focusVisible, &:focus-visible": {
    outline: "none",
    boxShadow: SHADOWS.FOCUS
  },
  "&.Mui-disabled": {
    opacity: 0.5
  },
  a: {
    textDecoration: "none"
  }
} as const;

export const SIZES = {
  LG: { padding: "13px 26px" },
  MD: { padding: "9px 18px", fontSize: "0.875rem" }
} as const;

export const primaryRecipe = {
  ...base,
  border: "1px solid transparent",
  background: COLORS.PRIMARY,
  color: COLORS.WHITE,
  borderRadius: RADIUS.PILL,
  boxShadow: SHADOWS.PRIMARY,
  ":hover": {
    backgroundColor: COLORS.PRIMARY_HOVER,
    cursor: "pointer",
    transform: "translateY(-1px)",
    boxShadow: "0 1px 2px rgba(46,32,150,0.25), 0 12px 28px -6px rgba(91,72,232,0.6)"
  },
  ":active": {
    transform: "translateY(0)"
  },
  "&.Mui-disabled": {
    opacity: 0.5,
    color: COLORS.WHITE
  }
} as const;

export const secondaryRecipe = {
  ...base,
  border: `1px solid ${COLORS.BLACK_10}`,
  backgroundColor: COLORS.WHITE,
  color: COLORS.BLACK,
  borderRadius: RADIUS.PILL,
  boxShadow: SHADOWS.XS,
  ":hover": {
    backgroundColor: COLORS.BLACK_2,
    borderColor: COLORS.BLACK_40,
    cursor: "pointer"
  }
} as const;

export const whiteRecipe = {
  ...base,
  border: "1px solid transparent",
  background: COLORS.WHITE,
  color: COLORS.BLACK,
  borderRadius: RADIUS.PILL,
  boxShadow: SHADOWS.SM,
  ":hover": {
    backgroundColor: COLORS.WHITE,
    cursor: "pointer",
    transform: "translateY(-1px)",
    boxShadow: SHADOWS.MD
  }
} as const;

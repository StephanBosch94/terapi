import Button from "@mui/material/Button";
import { experimental_sx as sx, styled } from "@mui/system";
import { COLORS, RADIUS, TRANSITIONS } from "./constants/ColorsConstatnts";

export const OutlineButtonStyled = styled(Button)(() => sx({
  border: "1px solid rgba(255,255,255,0.35)",
  borderRadius: RADIUS.PILL,
  fontWeight: 600,
  fontSize: "0.9375rem",
  lineHeight: "1.25rem",
  textDecoration: "none",
  color: COLORS.WHITE,
  padding: "13px 26px",
  backdropFilter: "blur(8px)",
  backgroundColor: "rgba(255,255,255,0.06)",
  transition: TRANSITIONS.BASE,
  ':hover': {
    cursor: "pointer",
    borderColor: COLORS.WHITE,
    backgroundColor: "rgba(255,255,255,0.14)"
  }
})) as typeof Button;

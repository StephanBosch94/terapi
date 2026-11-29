import { experimental_sx as sx, styled } from "@mui/system";
import { COLORS, RADIUS, TRANSITIONS } from "./constants/ColorsConstatnts";
import Button from "@mui/material/Button";

export const ErrorButton = styled(Button)(() => sx({
  background: COLORS.RED,
  borderRadius: RADIUS.PILL,
  fontWeight: 600,
  fontSize: "0.875rem",
  lineHeight: "1.25rem",
  color: COLORS.WHITE,
  padding: "9px 18px",
  transition: TRANSITIONS.BASE,
  ':hover': {
    backgroundColor: COLORS.RED_HOVER
  }
})) as typeof Button;

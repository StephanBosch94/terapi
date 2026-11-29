import Button from "@mui/material/Button";
import { experimental_sx as sx, styled } from "@mui/system";
import { COLORS, RADIUS, TRANSITIONS } from "./constants/ColorsConstatnts";

export const TertiaryButton = styled(Button)(() => sx({
  backgroundColor: "transparent",
  color: COLORS.PRIMARY,
  borderRadius: RADIUS.PILL,
  padding: "12px 24px",
  lineHeight: "1.25rem",
  fontWeight: 600,
  transition: TRANSITIONS.BASE,
  ':hover': {
    backgroundColor: COLORS.PRIMARY_10,
    cursor: "pointer",
  },
})) as typeof Button;

import Button from "@mui/material/Button";
import { experimental_sx as sx, styled } from "@mui/system";
import { RADIUS } from "./constants/ColorsConstatnts";
import { primaryRecipe, SIZES } from "./buttonBase";

export const PrimaryButtonRectangle = styled(Button)(() => sx({
  ...primaryRecipe,
  ...SIZES.LG,
  borderRadius: RADIUS.MD,
  display: "inline-flex",
  alignItems: "center"
})) as typeof Button;

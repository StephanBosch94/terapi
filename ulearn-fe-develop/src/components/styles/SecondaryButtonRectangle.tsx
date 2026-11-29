import Button from "@mui/material/Button";
import { experimental_sx as sx, styled } from "@mui/system";
import { RADIUS } from "./constants/ColorsConstatnts";
import { secondaryRecipe, SIZES } from "./buttonBase";

export const SecondaryButtonRectangle = styled(Button)(() => sx({
  ...secondaryRecipe,
  ...SIZES.LG,
  borderRadius: RADIUS.MD
})) as typeof Button;

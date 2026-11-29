import { experimental_sx as sx, styled } from "@mui/system";
import Button from "@mui/material/Button";
import { SIZES, whiteRecipe } from "./buttonBase";

export const WhiteButtonStyled = styled(Button)(() => sx({
  ...whiteRecipe,
  ...SIZES.LG,
  gap: "6px"
})) as typeof Button;

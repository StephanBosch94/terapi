import { experimental_sx as sx, styled } from "@mui/system";
import Button from "@mui/material/Button";
import { SIZES, whiteRecipe } from "./buttonBase";

export const WhiteButtonCompactedStyled = styled(Button)(() => sx({
  ...whiteRecipe,
  ...SIZES.MD,
  gap: "6px"
})) as typeof Button;

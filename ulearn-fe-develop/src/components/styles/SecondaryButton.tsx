import Button from "@mui/material/Button";
import { experimental_sx as sx, styled } from "@mui/system";
import { secondaryRecipe, SIZES } from "./buttonBase";

export const SecondaryButton = styled(Button)(() => sx({
  ...secondaryRecipe,
  ...SIZES.LG
})) as typeof Button;

import Button from "@mui/material/Button";
import { experimental_sx as sx, styled } from "@mui/system";
import { secondaryRecipe, SIZES } from "./buttonBase";

export const SecondaryButtonCompacted = styled(Button)(() => sx({
  ...secondaryRecipe,
  ...SIZES.MD,
  width: "fit-content"
})) as typeof Button;

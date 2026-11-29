import Button from "@mui/material/Button";
import { experimental_sx as sx, styled } from "@mui/system";
import { primaryRecipe, SIZES } from "./buttonBase";

export const PrimaryButtonCompacted = styled(Button)(() => sx({
  ...primaryRecipe,
  ...SIZES.MD,
  width: "fit-content"
})) as typeof Button;

import { experimental_sx as sx, styled } from "@mui/system";
import Button from "@mui/material/Button";
import { primaryRecipe, SIZES } from "./buttonBase";

export const PrimaryButton = styled(Button)(() => sx({
  ...primaryRecipe,
  ...SIZES.LG,
  gap: "6px"
})) as typeof Button;

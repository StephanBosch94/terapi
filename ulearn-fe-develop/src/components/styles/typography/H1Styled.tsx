import { styled, experimental_sx as sx } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import withTypohraphyVariant from "./helpers/MuiHOC";
import { FONTS } from "../constants/ColorsConstatnts";

const H1Styled = styled(Typography)(() => sx({
  fontFamily: FONTS.DISPLAY,
  fontWeight: "700 !important",
  letterSpacing: "-0.02em",
  lineHeight: 1.05,
  fontSize: { xs: "2.375rem", md: "4rem" }
})) as typeof Typography;

export default withTypohraphyVariant(H1Styled, "h1");
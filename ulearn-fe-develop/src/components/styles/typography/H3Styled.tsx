import { styled, experimental_sx as sx } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import withTypohraphyVariant from "./helpers/MuiHOC";
import { FONTS } from "../constants/ColorsConstatnts";

const H3Styled = styled(Typography)(() => sx({
    fontFamily: FONTS.DISPLAY,
    fontWeight: "700 !important",
    letterSpacing: "-0.015em",
    lineHeight: 1.2,
    fontSize: { xs: "1.25rem", md: "1.5rem" }
})) as typeof Typography;

export default withTypohraphyVariant(H3Styled, "h3");
import { styled, experimental_sx as sx } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import withTypohraphyVariant from "./helpers/MuiHOC";
import { FONTS } from "../constants/ColorsConstatnts";

const H4Styled = styled(Typography)(() => sx({
    fontFamily: FONTS.DISPLAY,
    fontWeight: "650 !important",
    letterSpacing: "-0.015em",
    lineHeight: 1.3,
    fontSize: { xs: "1.0625rem", md: "1.25rem" },
})) as typeof Typography;

export default withTypohraphyVariant(H4Styled, "h4");
import { styled, experimental_sx as sx } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import withTypohraphyVariant from "./helpers/MuiHOC";
import { FONTS } from "../constants/ColorsConstatnts";

const H2Styled = styled(Typography)(() => sx({
    fontFamily: FONTS.DISPLAY,
    fontWeight: "700 !important",
    letterSpacing: "-0.018em",
    lineHeight: 1.1,
    fontSize: { xs: "1.75rem", md: "2.75rem" }
})) as typeof Typography;


export default withTypohraphyVariant(H2Styled, "h2");
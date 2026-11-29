import { styled, experimental_sx as sx } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import withTypohraphyVariant from "./helpers/MuiHOC";
import { FONTS } from "../constants/ColorsConstatnts";

const H5Styled = styled(Typography)(() => sx({
    fontWeight: "600 !important",
    letterSpacing: "-0.01em",
    fontSize: "1rem",
    fontFamily: FONTS.DISPLAY
})) as typeof Typography;

export default withTypohraphyVariant(H5Styled, "h5");
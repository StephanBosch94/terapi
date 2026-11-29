import { styled, experimental_sx as sx } from "@mui/material/styles";
import Box from "@mui/material/Box";
import { COLORS, RADIUS, SHADOWS } from "../constants/ColorsConstatnts";

export const ModalBoxSmallStyled = styled(Box)(() => sx({
    position: "absolute",
    top: '50%',
    left: '50%',
    minWidth: { xs: "calc(100% - 32px)", md: "520px" },
    maxWidth: "640px",
    maxHeight: "100%",
    overflow: "auto",
    borderRadius: RADIUS.XL,
    transform: 'translate(-50%, -50%)',
    backgroundColor: COLORS.WHITE,
    boxShadow: SHADOWS.LG,
    padding: { xs: "20px", md: "32px" },
    display: "flex",
    flexFlow: "column noWrap",
    gap: "24px",
    "&:focus-visible": {
        outline: "none"
    }
})) as typeof Box;

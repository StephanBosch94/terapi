import { styled, experimental_sx as sx } from "@mui/material/styles";
import Box from "@mui/material/Box";
import { COLORS, RADIUS, SHADOWS } from "../constants/ColorsConstatnts";

export const ModalBoxStyled = styled(Box)(() => sx({
    position: "absolute",
    top: '50%',
    left: '50%',
    width: { xs: "calc(100% - 32px)", md: "560px" },
    borderRadius: RADIUS.XL,
    transform: 'translate(-50%, -50%)',
    backgroundColor: COLORS.WHITE,
    boxShadow: SHADOWS.LG,
    padding: { xs: "20px", md: "32px" },
    display: "flex",
    flexFlow: "column noWrap",
    gap: "24px"
})) as typeof Box;
import { experimental_sx as sx, styled } from "@mui/system";
import { COLORS, RADIUS, SHADOWS, TRANSITIONS } from "./constants/ColorsConstatnts";
import Box from "@mui/material/Box";

export const SocialButtonStyled = styled(Box)(() => sx({
    background: COLORS.WHITE,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minWidth: "max-content",
    gap: "8px",
    border: `1px solid ${COLORS.BLACK_10}`,
    borderRadius: RADIUS.PILL,
    boxShadow: SHADOWS.XS,
    transition: TRANSITIONS.BASE,
    color: COLORS.BLACK,
    padding: "12px 16px",
    fontWeight: 600,
    width: "100%",
    textDecoration: "none",
    ":hover": {
        backgroundColor: COLORS.BLACK_2,
        borderColor: COLORS.BLACK_40,
        cursor: "pointer"
    }
})) as typeof Box;
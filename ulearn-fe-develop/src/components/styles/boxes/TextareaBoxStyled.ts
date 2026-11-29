import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import { COLORS, RADIUS, SHADOWS } from "../constants/ColorsConstatnts";

export const TextareaBoxStyled = styled(Box)({
    width: "100%",
    "textarea": {
        width: "100%",
        border: `1px solid ${COLORS.BLACK_10}`,
        font: "inherit",
        fontSize: "0.9rem",
        padding: "12px 14px",
        minHeight: "120px",
        resize: "none",
        borderRadius: RADIUS.MD,
        outline: "none",
        transition: "border-color 160ms, box-shadow 160ms",
        ":focus": {
            borderColor: COLORS.PRIMARY,
            boxShadow: SHADOWS.FOCUS
        }
    }
}) as typeof Box;
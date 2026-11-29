
import { styled } from "@mui/material/styles";
import { COLORS, RADIUS, SHADOWS, TRANSITIONS } from "./constants/ColorsConstatnts";
import TextField from "@mui/material/TextField";

export const TextFieldStyled = styled(TextField)(({ theme }) => ({
    background: COLORS.WHITE,
    border: `1px solid ${(COLORS.BLACK_10)}`,
    borderRadius: RADIUS.MD,
    transition: TRANSITIONS.BASE,
    boxSizing: "border-box",
    ":hover": {
        borderColor: COLORS.BLACK_40
    },
    ":focus-within": {
        borderColor: COLORS.PRIMARY,
        boxShadow: SHADOWS.FOCUS
    },
    "fieldset": {
        border: "none"
    },
    "input": {
        paddingTop: "12px",
        paddingBottom: "12px",
        fontWeight: 400,
        color: COLORS.BLACK
    },
    "& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button": {
        display: "none",
    },
    "& input[type=number]": {
        MozAppearance: "textfield",
    },
})) as typeof TextField;
import { experimental_sx as sx, styled } from "@mui/system";
import { COLORS, RADIUS, SHADOWS, TRANSITIONS } from "./constants/ColorsConstatnts";
import ButtonUnstyled from '@mui/base/ButtonUnstyled';

export const IconButton = styled(ButtonUnstyled)(() => sx({
    borderRadius: RADIUS.SM,
    border: `1px solid ${COLORS.BLACK_10}`,
    backgroundColor: COLORS.WHITE,
    color: COLORS.PRIMARY,
    boxShadow: SHADOWS.XS,
    padding: "8px",
    fontFamily: "inherit",
    transition: TRANSITIONS.BASE,
    ":hover": {
        cursor: "pointer",
        borderColor: COLORS.PRIMARY_40,
        backgroundColor: COLORS.PRIMARY_5,
    }
})) as typeof ButtonUnstyled;

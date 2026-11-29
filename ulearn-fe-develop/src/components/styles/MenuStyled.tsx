import Menu from "@mui/material/Menu";
import { styled, experimental_sx as sx } from "@mui/material/styles";
import { COLORS, RADIUS, SHADOWS } from "./constants/ColorsConstatnts";

export const MenuStyled = styled(Menu)(() => sx({
    ".MuiList-padding": { padding: 0 },
    ".MuiPaper-root": {
        boxShadow: SHADOWS.LG,
        border: `1px solid ${COLORS.BLACK_10}`,
        borderRadius: RADIUS.MD,
        display: "flex",
        alignItems: "left",
        marginTop: "6px",
        padding: "0px"
    },
    ".MuiList-root": {
        width: "100%"
    }
})) as typeof Menu;
import { COLORS, RADIUS, SHADOWS } from "./constants/ColorsConstatnts";
import { styled, experimental_sx as sx } from "@mui/material/styles";
import { PrimaryButtonRectangle } from "./PrimaryButtonRectangle";
import Button from "@mui/material/Button";

export const TabItemButtonStyled = styled(PrimaryButtonRectangle)(() => sx({
    padding: "6px 14px",
    fontWeight: 500,
    color: COLORS.BLACK_60,
    backgroundColor: "transparent",
    borderRadius: RADIUS.PILL,
    boxShadow: "none",
    minWidth: "max-content",
    border: `1px solid transparent`,
    ":hover": {
        backgroundColor: COLORS.WHITE,
        color: COLORS.BLACK,
        transform: "none",
        boxShadow: "none"
    }
})) as typeof Button;

/** Segmented-control styling for a tab rendered inside TabsBoxStyled / TabsBoxShrinkedStyled. */
export const segmentedTabSx = (isActive: boolean) => ({
    backgroundColor: isActive ? COLORS.WHITE : "transparent",
    color: isActive ? COLORS.BLACK : COLORS.BLACK_60,
    fontWeight: isActive ? 600 : 500,
    boxShadow: isActive ? SHADOWS.SM : "none",
    ":hover": {
        backgroundColor: isActive ? COLORS.WHITE : "rgba(255,255,255,0.6)",
        color: COLORS.BLACK,
        boxShadow: isActive ? SHADOWS.SM : "none"
    }
});

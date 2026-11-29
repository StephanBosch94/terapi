import Box from "@mui/material/Box";
import { styled, experimental_sx as sx } from "@mui/material/styles";
import { COLORS, GRADIENTS, RADIUS, SHADOWS } from "../constants/ColorsConstatnts";

/** Light hero section: soft mesh gradient with a faded grid. */
export const HeroBackgroundBoxStyled = styled(Box)(() => sx({
    position: "relative",
    overflow: "hidden",
    backgroundColor: COLORS.WHITE,
    backgroundImage: GRADIENTS.HERO_MESH,
    padding: { xs: "40px 0px 48px", md: "96px 0px 112px" },
    "::before": {
        content: '""',
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        backgroundImage: `linear-gradient(${COLORS.BLACK_10} 1px, transparent 1px), linear-gradient(90deg, ${COLORS.BLACK_10} 1px, transparent 1px)`,
        backgroundSize: "56px 56px",
        opacity: 0.45,
        maskImage: "radial-gradient(ellipse 70% 60% at 50% 30%, black 0%, transparent 75%)",
        WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 30%, black 0%, transparent 75%)"
    },
    "> *": {
        position: "relative"
    }
})) as typeof Box;

/** Dark hero section used for the business audience. */
export const HeroDarkBackgroundBoxStyled = styled(Box)(() => sx({
    position: "relative",
    overflow: "hidden",
    background: GRADIENTS.DARK_SECTION,
    padding: { xs: "40px 0px 48px", md: "96px 0px 112px" },
    "::before": {
        content: '""',
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        backgroundImage: "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
        backgroundSize: "56px 56px",
        maskImage: "radial-gradient(ellipse 70% 70% at 70% 40%, black 0%, transparent 80%)",
        WebkitMaskImage: "radial-gradient(ellipse 70% 70% at 70% 40%, black 0%, transparent 80%)"
    },
    "> *": {
        position: "relative"
    }
})) as typeof Box;

/** Wraps a hero image with a soft brand glow and rounded corners. */
export const HeroImageFrameStyled = styled(Box)(() => sx({
    position: "relative",
    lineHeight: 0,
    "::before": {
        content: '""',
        position: "absolute",
        inset: { xs: "-12px", md: "-24px" },
        borderRadius: RADIUS.XL,
        background: "linear-gradient(140deg, rgba(91,72,232,0.22), rgba(255,128,82,0.18) 60%, rgba(201,242,107,0.22))",
        filter: "blur(28px)",
        zIndex: 0
    },
    img: {
        position: "relative",
        zIndex: 1,
        display: "block",
        maxWidth: "100%",
        height: "auto",
        borderRadius: RADIUS.XL,
        boxShadow: SHADOWS.LG
    }
})) as typeof Box;

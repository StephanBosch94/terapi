import { useTranslation } from "components/core/TranslationProvider";
import React from "react";
import { styled, experimental_sx as sx } from "@mui/material/styles";
import PStyled from "components/styles/typography/PStyled";
import { COLORS, FONTS, RADIUS, SHADOWS, TRANSITIONS } from "components/styles/constants/ColorsConstatnts";
import H2Styled from "components/styles/typography/H2Styled";
import H5Styled from "components/styles/typography/H5Styled";
import Body1Styled from "components/styles/typography/Body1Styled";
import { ProcessHeadingType, ProcessType } from "core/services/Types/AppTypes";
import Box from "@mui/material/Box";
import { AnimatedContainer } from "components/styles/AnimatedContainerStyled";

const BackgroundBoxStyled = styled(Box)(() => sx({
    backgroundColor: COLORS.WHITE,
    padding: { xs: "64px 0px", md: "112px 0px" }
})) as typeof Box;

const StepsGridStyled = styled(Box)(() => sx({
    display: "grid",
    gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(auto-fit, minmax(220px, 1fr))" },
    gap: { xs: "12px", md: "20px" },
    counterReset: "step"
})) as typeof Box;

const StepCardStyled = styled(Box)(() => sx({
    position: "relative",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    padding: { xs: "24px", md: "28px" },
    borderRadius: RADIUS.LG,
    backgroundColor: COLORS.WHITE,
    border: `1px solid ${COLORS.BLACK_10}`,
    boxShadow: SHADOWS.XS,
    transition: TRANSITIONS.BASE,
    overflow: "hidden",
    ":hover": {
        transform: "translateY(-4px)",
        boxShadow: SHADOWS.MD,
        borderColor: COLORS.PRIMARY_20
    },
    ":hover .step-number": {
        backgroundColor: COLORS.PRIMARY,
        color: COLORS.WHITE,
        borderColor: COLORS.PRIMARY
    }
})) as typeof Box;

const StepNumberStyled = styled(Box)(() => sx({
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "44px",
    height: "44px",
    borderRadius: RADIUS.MD,
    backgroundColor: COLORS.PRIMARY_10,
    border: `1px solid ${COLORS.PRIMARY_20}`,
    color: COLORS.PRIMARY,
    fontFamily: FONTS.DISPLAY,
    fontWeight: 700,
    fontSize: "1.0625rem",
    letterSpacing: "-0.02em",
    transition: TRANSITIONS.BASE,
    marginBottom: "8px"
})) as typeof Box;

const StepGhostNumberStyled = styled(Box)(() => sx({
    position: "absolute",
    top: "-6px",
    right: "16px",
    fontFamily: FONTS.DISPLAY,
    fontWeight: 800,
    fontSize: "5.5rem",
    lineHeight: 1,
    letterSpacing: "-0.06em",
    color: COLORS.BLACK_5,
    pointerEvents: "none",
    userSelect: "none"
})) as typeof Box;

const formatStepNumber = (idx: number) => `${idx + 1}`.padStart(2, "0");

const Process = ({ processes, headings, bgColor }: { processes: ProcessType[], headings: ProcessHeadingType, bgColor: string }) => {
    const { t } = useTranslation();

    return (
        <BackgroundBoxStyled sx={{ backgroundColor: bgColor }}>
            <AnimatedContainer>
                <Box sx={{ display: "flex", alignItems: "center", flexDirection: "column", gap: "16px", marginBottom: { xs: "32px", md: "56px" } }}>
                    <H2Styled sx={{ textAlign: "center" }}>{t(headings.titleKey)}</H2Styled>
                    <PStyled sx={{ textAlign: "center", maxWidth: "720px", fontSize: "1.125rem" }}>{t(headings.descriptionKey)}</PStyled>
                </Box>
                <StepsGridStyled component="ol" sx={{ listStyle: "none", margin: 0, padding: 0 }}>
                    {processes.map((process, idx) => (
                        <StepCardStyled component="li" key={idx}>
                            <StepGhostNumberStyled aria-hidden="true">{formatStepNumber(idx)}</StepGhostNumberStyled>
                            <StepNumberStyled className="step-number">{idx + 1}</StepNumberStyled>
                            <H5Styled sx={{ fontSize: "1.125rem", position: "relative" }}>{t(process.nameKey)}</H5Styled>
                            <Body1Styled sx={{ fontSize: "0.9375rem", position: "relative" }}>{t(process.descriptionKey)}</Body1Styled>
                        </StepCardStyled>
                    ))}
                </StepsGridStyled>
            </AnimatedContainer>
        </BackgroundBoxStyled>
    )
}

export default Process;

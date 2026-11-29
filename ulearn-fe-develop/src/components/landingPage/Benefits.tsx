import { styled, experimental_sx as sx } from "@mui/material/styles";
import { COLORS, RADIUS, SHADOWS, TRANSITIONS } from "components/styles/constants/ColorsConstatnts";
import React from "react";
import H2Styled from "components/styles/typography/H2Styled";
import { useTranslation } from "components/core/TranslationProvider";
import { BenefitType, BenefitHeadingType } from "core/services/Types/AppTypes";
import H5Styled from "components/styles/typography/H5Styled";
import Body1Styled from "components/styles/typography/Body1Styled";
import PStyled from "components/styles/typography/PStyled";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Image from "next/image";
import { AnimatedContainer } from "components/styles/AnimatedContainerStyled";

const BackgroundBoxStyled = styled(Box)(() => sx({
    backgroundColor: COLORS.WHITE,
    padding: { xs: "64px 0px", md: "112px 0px" }
})) as typeof Box;

const BenefitCardStyled = styled(Box)(() => sx({
    height: "100%",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    padding: { xs: "24px", md: "28px" },
    borderRadius: RADIUS.LG,
    backgroundColor: COLORS.WHITE,
    border: `1px solid ${COLORS.BLACK_10}`,
    boxShadow: SHADOWS.XS,
    transition: TRANSITIONS.BASE,
    ":hover": {
        transform: "translateY(-4px)",
        boxShadow: SHADOWS.MD,
        borderColor: COLORS.PRIMARY_20
    }
})) as typeof Box;

const CardBoxStyled = styled(Box)(() => sx({
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "52px",
    height: "52px",
    backgroundColor: COLORS.PRIMARY_10,
    border: `1px solid ${COLORS.PRIMARY_20}`,
    borderRadius: RADIUS.MD
})) as typeof Box;

const BenefitContentBox = styled(Box)(() => sx({
    display: "flex",
    flexDirection: "column",
    gap: "8px"
})) as typeof Box;

const BenefitTitleBox = styled(Box)(() => sx({
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    maxWidth: "720px"
})) as typeof Box;


const Benefits = ({ benefits, bgColor, heading }: { benefits: BenefitType[], bgColor: string, heading: BenefitHeadingType }) => {
    const { t } = useTranslation();
    return (
        <BackgroundBoxStyled sx={{ backgroundColor: bgColor }}>
            <AnimatedContainer>
                <Grid container columns={12} spacing={4}>
                    <Grid item xs={12}>
                        <BenefitTitleBox>
                            <H2Styled>{t(heading.titleKey)}</H2Styled>
                            <PStyled sx={{ fontSize: "1.125rem" }}>{t(heading.descriptionKey)}</PStyled>
                        </BenefitTitleBox>
                    </Grid>
                    <Grid item xs={12}>
                        <Grid container spacing={2.5}>
                            {benefits.map((benefit, idx) =>
                                <Grid item xs={12} md={6} lg={3} key={idx}>
                                    <BenefitCardStyled>
                                        <CardBoxStyled>
                                            <Image src={benefit.imgPath} height={26} width={26} alt={benefit.altText} quality={75}/>
                                        </CardBoxStyled>
                                        <BenefitContentBox>
                                            <H5Styled sx={{ fontSize: "1.125rem" }}>{t(benefit.nameKey)}</H5Styled>
                                            <Body1Styled sx={{ fontSize: "0.9375rem" }}>{t(benefit.descriptionKey)}</Body1Styled>
                                        </BenefitContentBox>
                                    </BenefitCardStyled>
                                </Grid>
                            )}
                        </Grid>
                    </Grid>
                </Grid>
            </AnimatedContainer>
        </BackgroundBoxStyled>
    )
}

export default Benefits;


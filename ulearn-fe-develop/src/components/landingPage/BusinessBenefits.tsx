import React from "react";
import { styled, experimental_sx as sx } from "@mui/material/styles";
import { useTranslation } from "components/core/TranslationProvider";
import PStyled from "components/styles/typography/PStyled";
import Image from 'next/image';
import Box from "@mui/material/Box";
import { LOADING_IMAGES } from "core/constants/loadingImagesConstants";
import { COLORS, GRADIENTS, RADIUS, SHADOWS } from "components/styles/constants/ColorsConstatnts";
import { TRANSLATION_KEYS } from "core/constants/translationConstants";
import AppLogo from "assets/app_logo_business_horizontal.svg";
import CheckIcon from "assets/check-circle-fill.svg";
import ArrowIcon from "assets/arrow-right.svg";
import { AnimatedContainer } from "components/styles/AnimatedContainerStyled";
import routes from "routes/routes";
import { useRouter } from "next/router";
import { WhiteButtonStyled } from "components/styles/WhiteButtonStyled";
import H2Styled from "components/styles/typography/H2Styled";


const BackgroundBoxStyled = styled(Box)(() => sx({
    padding: { xs: "32px 0px", md: "56px 0px" }
})) as typeof Box;

const StyledIcon = styled(Box)(() => sx({
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flex: "0 0 auto",
    svg: {
        color: COLORS.LIME,
        width: "22px",
        height: "22px"
    }
})) as typeof Box;

const BusinessBenefitsBoxStyled = styled(Box)(() => sx({
    display: "flex",
    flexFlow: { xs: "column noWrap", md: "row noWrap" },
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
    padding: { xs: "32px 24px", md: "72px" },
    borderRadius: RADIUS.XL,
    height: "100%",
    gap: { xs: "32px", md: "48px" },
    background: GRADIENTS.DARK_SECTION,
    boxShadow: SHADOWS.LG,
    "::before": {
        content: '""',
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        backgroundImage: "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
        maskImage: "linear-gradient(to left, black, transparent 70%)",
        WebkitMaskImage: "linear-gradient(to left, black, transparent 70%)"
    },
    "> *": {
        position: "relative"
    }
})) as typeof Box;


const StyledLogoIcon = styled(Box)(() => sx({
    display: "flex",
    alignItems: "start",
    justifyContent: "center",
})) as typeof Box;

const BenefitBoxStyled = styled(Box)(() => sx({
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: "12px"
})) as typeof Box;

const BenefitsBoxStyled = styled(Box)(() => sx({
    display: "flex",
    gap: "16px",
    flexDirection: "column",
    alignItems: "flex-start"
})) as typeof Box;

const HeaderBoxStyled = styled(Box)(() => sx({
    display: "flex",
    flexFlow: "column noWrap",
    gap: "16px",
    alignItems: "start"
})) as typeof Box;

const ContentBoxStyled = styled(Box)(() => sx({
    height: "100%",
    width: "100%",
    display: "flex",
    flexFlow: "column wrap",
    gap: { xs: "32px", md: "40px" }
})) as typeof Box;


const ImageBoxStyled = styled(Box)(() => sx({
    display: "flex",
    justifyContent: "end",
    width: "100%",
    ".image": {
        width: { md: "80%", xs: "100%" },
        height: "auto",
        borderRadius: RADIUS.LG,
        boxShadow: "0 24px 64px -16px rgba(0,0,0,0.5)",
        border: "1px solid rgba(255,255,255,0.12)"
    }
})) as typeof Box;

const Business = () => {
    const { t } = useTranslation();
    const router = useRouter();

    const handleClick = () => {
        router.push(routes.companyLandingPage.path);
    }

    return (
        <React.Fragment>
            <BackgroundBoxStyled>
                <AnimatedContainer>
                    <BusinessBenefitsBoxStyled>
                        <ContentBoxStyled>
                            <HeaderBoxStyled>
                                <StyledLogoIcon><AppLogo /></StyledLogoIcon>
                                <H2Styled sx={{ color: COLORS.WHITE }}>{t(TRANSLATION_KEYS.COMPANY_BUSINESS_ITEM.DESCRIPTION)}</H2Styled>
                            </HeaderBoxStyled>
                            <BenefitsBoxStyled>
                                <BenefitBoxStyled>
                                    <StyledIcon><CheckIcon /></StyledIcon>
                                    <PStyled sx={{ color: "rgba(255,255,255,0.86)" }}>{t(TRANSLATION_KEYS.COMPANY_BUSINESS_ITEM.FIRST_BENEFIT)}</PStyled>
                                </BenefitBoxStyled>
                                <BenefitBoxStyled>
                                    <StyledIcon><CheckIcon /></StyledIcon>
                                    <PStyled sx={{ color: "rgba(255,255,255,0.86)" }}>{t(TRANSLATION_KEYS.COMPANY_BUSINESS_ITEM.SECOND_BENEFIT)}</PStyled>
                                </BenefitBoxStyled>
                                <BenefitBoxStyled>
                                    <StyledIcon><CheckIcon /></StyledIcon>
                                    <PStyled sx={{ color: "rgba(255,255,255,0.86)" }}>{t(TRANSLATION_KEYS.COMPANY_BUSINESS_ITEM.THIRD_BENEFIT)}</PStyled>
                                </BenefitBoxStyled>
                            </BenefitsBoxStyled>
                            <Box sx={{ display: "inline-block" }}>
                                <WhiteButtonStyled onClick={handleClick}>{t(TRANSLATION_KEYS.COMPANY_BUSINESS_ITEM.LEARN_MORE)} <ArrowIcon /></WhiteButtonStyled>
                            </Box>
                        </ContentBoxStyled>
                        <ImageBoxStyled>
                            <Image className="image" src="/images/business_section.png" alt="Online language lessons for businesses" height={400} width={360} quality={100} priority={true} placeholder="blur" blurDataURL={LOADING_IMAGES.BUSINESS.MAIN} />
                        </ImageBoxStyled>
                    </BusinessBenefitsBoxStyled>
                </AnimatedContainer>
            </BackgroundBoxStyled>
        </React.Fragment >)
}
export default Business;
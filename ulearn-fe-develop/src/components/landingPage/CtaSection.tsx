import React from "react";
import { styled, experimental_sx as sx } from "@mui/material/styles";
import { useTranslation } from "components/core/TranslationProvider";
import { COLORS, GRADIENTS, RADIUS, SHADOWS } from "components/styles/constants/ColorsConstatnts";
import PStyled from "components/styles/typography/PStyled";
import { CtaType } from "core/services/Types/AppTypes";
import H2Styled from "components/styles/typography/H2Styled";
import { WhiteButtonStyled } from "components/styles/WhiteButtonStyled";
import AuthModalProvider, { useAuthModalContext } from "components/modals/AuthModalProvider";
import { UserRoleEnum } from "core/constants/enums/UserRoleEnum";
import Box from "@mui/material/Box";
import ArrowIcon from "assets/arrow-right.svg";
import { AnimatedContainer } from "components/styles/AnimatedContainerStyled";


const BackgroundBoxStyled = styled(Box)(() => sx({
    padding: { xs: "48px 0px", md: "96px 0px" }
})) as typeof Box;

const CtaBoxStyled = styled(Box)(() => sx({
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
    padding: { xs: "48px 24px", md: "96px 56px" },
    borderRadius: RADIUS.XL,
    width: "100%",
    gap: "36px",
    background: GRADIENTS.PRIMARY,
    boxShadow: SHADOWS.LG,
    "::before": {
        content: '""',
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        background: "radial-gradient(50% 80% at 85% 0%, rgba(255,128,82,0.45) 0%, rgba(255,128,82,0) 70%), radial-gradient(40% 70% at 10% 100%, rgba(201,242,107,0.30) 0%, rgba(201,242,107,0) 70%)"
    },
    "::after": {
        content: '""',
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        backgroundImage: "linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
        maskImage: "radial-gradient(ellipse 60% 70% at 50% 50%, black 0%, transparent 80%)",
        WebkitMaskImage: "radial-gradient(ellipse 60% 70% at 50% 50%, black 0%, transparent 80%)"
    },
    "> *": {
        position: "relative",
        zIndex: 1
    }
})) as typeof Box;

const TextBoxStyled = styled(Box)(() => sx({
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    alignItems: "center",
    maxWidth: "760px"
})) as typeof Box;


const TertiaryButtonStyled = styled(WhiteButtonStyled)(() => sx({
    padding: "15px 28px",
    fontSize: "1rem",
    color: COLORS.PRIMARY_DARK
})) as typeof WhiteButtonStyled;

type PageSourceType = "studentPage" | "tutorPage" | "companyPage";

const CtaSection = ({ cta, bgColor, source }: { cta: CtaType, bgColor: string, source: PageSourceType }) => {
    const { t } = useTranslation();
    const { setOpen } = useAuthModalContext();

    return (
        <React.Fragment>
            <BackgroundBoxStyled sx={{ backgroundColor: bgColor }}>
                <AnimatedContainer>
                    <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                        <CtaBoxStyled>
                            <TextBoxStyled>
                                <H2Styled sx={{ color: COLORS.WHITE, textAlign: "center" }} >{t(cta.headingKey)}</H2Styled>
                                <PStyled sx={{ color: "rgba(255,255,255,0.82)", textAlign: "center", fontSize: "1.125rem" }}>{t(cta.descriptionKey)}</PStyled>
                            </TextBoxStyled>
                            <Box>
                                {source === "studentPage" ? <TertiaryButtonStyled onClick={() => setOpen(UserRoleEnum.Student, "registration")}>{t(cta.buttonTextKey)} <ArrowIcon/></TertiaryButtonStyled> : <></>}
                                {source === "tutorPage" ? <TertiaryButtonStyled onClick={() => setOpen(UserRoleEnum.Tutor, "registration")}>{t(cta.buttonTextKey)} <ArrowIcon/></TertiaryButtonStyled> : <></>}
                                {source === "companyPage" ? <TertiaryButtonStyled onClick={() => setOpen(UserRoleEnum.Company, "registration")}>{t(cta.buttonTextKey)} <ArrowIcon/></TertiaryButtonStyled> : <></>}
                            </Box>
                        </CtaBoxStyled>
                    </Box>
                </AnimatedContainer>
            </BackgroundBoxStyled>
        </React.Fragment>
    )
}

const CtaSectionWithProviders = (props: { cta: CtaType, bgColor: string, source: PageSourceType }) => {

    return (
        <AuthModalProvider>
            <CtaSection {...props} />
        </AuthModalProvider>
    )
}

export default CtaSectionWithProviders;
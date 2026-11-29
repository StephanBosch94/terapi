import { COLORS, FONTS, GRADIENTS, RADIUS, SHADOWS } from "components/styles/constants/ColorsConstatnts";
import { HeroBackgroundBoxStyled } from "components/styles/boxes/HeroStyled";
import { styled, experimental_sx as sx } from "@mui/material/styles";
import React, { useContext, useEffect, useState, useMemo } from "react";
import PStyled from "components/styles/typography/PStyled";
import { PrimaryButton } from "components/styles/PrimaryButton";
import { TRANSLATION_KEYS } from "core/constants/translationConstants";
import { useTranslation } from "components/core/TranslationProvider";
import Image from 'next/image'
import AuthModalProvider from "components/modals/AuthModalProvider";
import routes from "routes/routes";
import { UIContext } from "components/core/UIContextProvider";
import { useRouter } from "next/router";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import { LOADING_IMAGES } from "core/constants/loadingImagesConstants";
import ArrowIcon from "assets/arrow-right.svg";
import Typography from "@mui/material/Typography";
import { ContainerStyled } from "components/styles/ContainerStyled";
import Link from "next/link";
import CheckIcon from "assets/check-circle.svg";
import Body1Styled from "components/styles/typography/Body1Styled";

const Spacing = { xs: "32px", md: "60px" }
const BackgroundBoxStyled = HeroBackgroundBoxStyled;

const HeroImageFrameStyled = styled(Box)(() => sx({
    position: "relative",
    flex: "0 0 auto",
    maxWidth: { xs: "100%", md: "520px" },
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
        filter: "drop-shadow(0 24px 48px rgba(16,18,35,0.16))"
    }
})) as typeof Box;

const FeaturePillStyled = styled(Box)(() => sx({
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "6px 14px 6px 8px",
    borderRadius: RADIUS.PILL,
    backgroundColor: "rgba(255,255,255,0.8)",
    backdropFilter: "blur(8px)",
    border: `1px solid ${COLORS.BLACK_10}`,
    boxShadow: SHADOWS.XS,
    alignSelf: { xs: "flex-start", sm: "auto" }
})) as typeof Box;

const TopHeroSectionStyled = styled(Box)(() => sx({
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "start",
    height: "100%",
    gap: { xs: "20px", md: "28px" },
    paddingRight: { xs: "0px", md: "24px" }
})) as typeof Box;

const FeatureIcon = styled(Box)(() =>({
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "24px",
    height: "24px",
    borderRadius: RADIUS.PILL,
    backgroundColor: COLORS.GREEN_10,
    svg:{
        color: COLORS.GREEN,
        width: "16px",
        height: "16px"
    }
})) as typeof Box;

const AnimationContainerBoxStyled = styled(Typography)(() => sx({
    fontFamily: FONTS.DISPLAY,
    fontWeight: "700 !important",
    letterSpacing: "-0.018em",
    fontSize: { xs: "2.5rem", md: "4.25rem" },
    lineHeight: { xs: "2.875rem", md: "4.5rem" },
    color: COLORS.BLACK,
    transition: "all 1s ease",
    "> *": {
        width: "fit-content",
    },
    ".box": {
        overflow: "hidden",
        height: { xs: "2.5rem", md: "3.5rem" },
    },
    "b": {
        transition: "all 1s ease",
        borderRight: `.08em solid ${COLORS.ACCENT}`, /* The typwriter cursor */
        paddingRight: "0.04em",
        whiteSpace: "nowrap", /* Keeps the content on a single line */
        color: COLORS.PRIMARY,
        backgroundImage: "linear-gradient(100deg, rgb(91,72,232) 0%, rgb(140,92,255) 55%, rgb(255,128,82) 100%)",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        fontWeight: "700 !important",
        fontSize: "inherit",
        "> .underline": {
            color: COLORS.BACKGROUND,
        },
    },
    ".selected": {
        backgroundColor: COLORS.PRIMARY_10,
        borderRadius: RADIUS.XS
    }
})) as typeof Typography;

const ContainerCustomStyled = styled(ContainerStyled)(() => sx({
    animation: "fade-up 0.5s",
    display: "flex",
    gap: "24px",
    flexDirection: "column",
    animationTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
})) as typeof ContainerStyled;

const ImageSectionGridStyled = styled(Grid)(() => sx({
    display: { xs: "inline-flex", md: "inline-flex" },
    alignItems: "flex-start",
    gap: { xs: "16px", md: "40px" },
    width: "100%",
})) as typeof Grid;

const motionBoxStyles = {
    flex: "1 1 auto",
    display: "flex"
}

const texts = [
    TRANSLATION_KEYS.STUDENT_HERO.ANIMATION_TEXT_ONE,
    TRANSLATION_KEYS.STUDENT_HERO.ANIMATION_TEXT_TWO,
    TRANSLATION_KEYS.STUDENT_HERO.ANIMATION_TEXT_THREE,
    TRANSLATION_KEYS.STUDENT_HERO.ANIMATION_TEXT_FOUR
];

const imageDimensions = {
    width: 580,
    height: 720
}

const imageDimensionsMobile = {
    width: 518,
    height: 344
}

type AnimationStateType = "typing" | "deletion";
const AnimationSettings = {
    typingSpeed: 200,
    deletingSpeed: 1000
}

const AnimatedText = () => {
    const { t } = useTranslation();
    const [index, setIndex] = useState(0);
    const [text, setText] = useState(t(texts[0]));
    const [state, setState] = useState<AnimationStateType>("typing")
    const { locale } = useRouter();
    const translations = useMemo(() => texts.map(x => t(x)), [locale]);
    const { screenType } = useContext(UIContext);
    const titleKey = screenType === "desktop" ? TRANSLATION_KEYS.STUDENT_HERO.TITLE : TRANSLATION_KEYS.STUDENT_HERO.MOBILE_TITLE;

    useEffect(() => {
        switch (state) {
            case "typing": {
                if (text.length === translations[index].length) {
                    setState("deletion");
                    return;
                }
                const timeout = setTimeout(() => {
                    setText(translations[index].slice(0, text.length + 1))
                }, AnimationSettings.typingSpeed);

                return () => clearTimeout(timeout);
            }
            case "deletion": {
                const timeout = setTimeout(() => {
                    setText("");
                    setIndex(prev => prev < translations.length - 1 ? prev + 1 : 0);
                    setState("typing");
                }, AnimationSettings.deletingSpeed);

                return () => clearTimeout(timeout);
            }
            default:
                return;
        }
    }, [index, text, state, translations]);

    return (
        <AnimationContainerBoxStyled variant="h1" dangerouslySetInnerHTML={{ __html: (t(titleKey, { language: `<b class="${state === "deletion" ? "selected" : ""}">${text}</b>` })) }} />)
}

const StudentHeroHeader = () => {
    const { t } = useTranslation();

    return (
        <Box >
            <TopHeroSectionStyled>
                <AnimatedText />
                <PStyled sx={{ textAlign: "left", maxWidth: "580px", fontSize: { xs: "1.0625rem", md: "1.1875rem" }, lineHeight: 1.6 }}>{t(TRANSLATION_KEYS.STUDENT_HERO.DESCRIPTION)}</PStyled>
                <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, alignItems: { xs: "stretch", sm: "center" }, gap: "16px", width: { xs: "100%", sm: "auto" }, marginTop: "4px" }}>
                    <Link href={routes.search.path} style={{ textDecoration: "none" }}><PrimaryButton sx={{ padding: "15px 28px", fontSize: "1rem", width: { xs: "100%", sm: "auto" } }}>{t(TRANSLATION_KEYS.STUDENT_HERO.GET_STARTED)} <ArrowIcon /></PrimaryButton></Link>
                    <FeaturePillStyled>
                        <FeatureIcon><CheckIcon /></FeatureIcon>
                        <Body1Styled sx={{ textAlign: "left", color: COLORS.BLACK_80, fontWeight: 500 }}>{t(TRANSLATION_KEYS.STUDENT_HERO.FEATURE)}</Body1Styled>
                    </FeaturePillStyled>
                </Box>
            </TopHeroSectionStyled>
        </Box>
    )
}

const StudentHeroDesktopImage = ({ src, blurDataUrl, height, width }: { src: string, blurDataUrl: string, height: number, width: number }) => {
    return (
        <Image src={src} placeholder="blur" blurDataURL={blurDataUrl} height={height} width={width} quality={75} priority={true} alt="User's image" />
    )
}

const StudentHeroMobileImage = ({ src, blurDataUrl, height, width }: { src: string, blurDataUrl: string, height: number, width: number }) => {
    return (
        <Image src={src} placeholder="blur" blurDataURL={blurDataUrl} height={height} width={width} quality={75} priority={true} alt="User's image" style={{ height: "auto", width: "100%" }} />
    )
}

const MobileStudentHero = () => {

    return (
        <BackgroundBoxStyled >
            <ContainerCustomStyled>
                <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, justifyContent: "center", gap: Spacing }}>
                    <StudentHeroHeader />
                    <HeroImageFrameStyled>
                        <StudentHeroMobileImage src="/images/student_hero_mobile.png" blurDataUrl={LOADING_IMAGES.STUDENT_HERO.MOBILE} height={imageDimensionsMobile.height} width={imageDimensionsMobile.width} />
                    </HeroImageFrameStyled>
                </Box>
            </ContainerCustomStyled>
        </BackgroundBoxStyled>

    )
}

const DesktopStudentHero = () => {

    return (
        <BackgroundBoxStyled>
            <ContainerCustomStyled>
                <Box sx={{ display: "flex", flexDirection: { xs: "row", md: "row !important" }, justifyContent: "space-between", alignItems: "center", gap: Spacing }}>
                    <StudentHeroHeader />
                    <HeroImageFrameStyled>
                        <StudentHeroDesktopImage src="/images/student_hero_desktop.png" blurDataUrl={LOADING_IMAGES.STUDENT_HERO.DESKTOP} height={imageDimensions.height} width={imageDimensions.width} />
                    </HeroImageFrameStyled>
                </Box>
            </ContainerCustomStyled>
        </BackgroundBoxStyled>
    )
}

const StudentHero = () => {
    const { screenType } = useContext(UIContext);

    return (
        <>
            {screenType === "desktop" ? <DesktopStudentHero /> : <></>}
            {screenType === "mobile" ? <MobileStudentHero /> : <></>}
        </>
    )
}

const StudentHeroWithProviders = () => (
    <AuthModalProvider>
        <StudentHero />
    </AuthModalProvider>
)

export default StudentHeroWithProviders;
import CookiesIcon from "assets/emoji/cookies.svg";
import Box from "@mui/material/Box";
import { styled, experimental_sx as sx } from "@mui/material/styles";
import { useEffect, useState } from "react";
import { PrimaryButtonRectangle } from "../styles/PrimaryButtonRectangle";
import { SecondaryButtonRectangle } from "../styles/SecondaryButtonRectangle";
import { COLORS, FONTS, RADIUS, SHADOWS } from "../styles/constants/ColorsConstatnts";
import Body1Styled from "components/styles/typography/Body1Styled";
import { TRANSLATION_KEYS } from "core/constants/translationConstants";
import { useTranslation } from "components/core/TranslationProvider";
import { getStorage } from "core/services/Core/StorageService";
import { cacheConstants } from "core/constants/cacheConstants";
import Typography from "@mui/material/Typography";

const IconBoxStyled = styled(Box)(() => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flex: "0 0 auto",
    width: "40px",
    height: "40px",
    borderRadius: RADIUS.MD,
    backgroundColor: COLORS.YELLOW_LIGHT,
    svg: {
        transform: "scale(1.5)"
    }
})) as typeof Box;

const ModalBoxStyled = styled(Box)(() => sx({
    position: "fixed",
    zIndex: "1200",
    bottom: { xs: "12px", md: "24px" },
    left: { xs: "12px", md: "24px" },
    right: { xs: "12px", md: "auto" },
    width: { xs: "auto", md: "420px" },
    backgroundColor: COLORS.WHITE,
    border: `1px solid ${COLORS.BLACK_10}`,
    borderRadius: RADIUS.LG,
    boxShadow: SHADOWS.LG,
    animation: "fade-up 0.4s cubic-bezier(0.2, 0, 0, 1)",
})) as typeof Box;

const ContentBoxStyled = styled(Box)(() => sx({
    display: "flex",
    flexFlow: "column",
    gap: "16px",
    padding: { xs: "20px", md: "24px" }
})) as typeof Box;

const ButtonBoxStyled = styled(Box)(() => sx({
    display: "flex",
    gap: "8px",
    flexFlow: "row",
    width: "100%",
    "> *": {
        flex: "1 1 0",
        padding: "10px 16px"
    }
})) as typeof Box;

const HeadingBoxStyled = styled(Box)(() => sx({
    display: "flex",
    gap: "4px",
    flexFlow: "column noWrap"
})) as typeof Box;

const DescriptionTextStyled = styled(Body1Styled)(() => sx({
    fontSize: {xs: "0.75rem", md: "0.875rem"},
    color: COLORS.BLACK_60,
    a: {
        color: COLORS.PRIMARY
    }
})) as typeof Body1Styled;

const PrimaryButtonRectangleStyled = PrimaryButtonRectangle;

type CookiesType = "all" | "essential_only";

const CookiesModal = () => {
    const { t } = useTranslation();
    const [open, setOpen] = useState(false);

    useEffect(() => {
        checkCookies();
    }, []);

    const checkCookies = async () => {
        const storage = await getStorage();
        const cookiesValue = await storage.getCommonValue<string>(cacheConstants.cookies);
        if (!cookiesValue) {
            setOpen(true);
        }
    }

    const handleClick = async (type: CookiesType) => {
        const storage = await getStorage();
        await storage.setCommonValue(cacheConstants.cookies, type);
        setOpen(false);
    }

    return (
        <>
            {open ? (
                <ModalBoxStyled role="dialog" aria-live="polite" aria-label={t(TRANSLATION_KEYS.COOKIES.TITLE)}>
                    <ContentBoxStyled>
                        <Box sx={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                            <IconBoxStyled><CookiesIcon /></IconBoxStyled>
                            <HeadingBoxStyled>
                                <Typography sx={{ color: COLORS.BLACK, fontFamily: FONTS.DISPLAY, fontWeight: "600", fontSize: "1rem", letterSpacing: "-0.01em" }}>{t(TRANSLATION_KEYS.COOKIES.TITLE)}</Typography>
                                <DescriptionTextStyled
                                    dangerouslySetInnerHTML={{ __html: t(TRANSLATION_KEYS.COOKIES.DESCRIPTION) }}
                                />
                            </HeadingBoxStyled>
                        </Box>
                        <ButtonBoxStyled>
                            <SecondaryButtonRectangle onClick={() => handleClick("essential_only")}>{t(TRANSLATION_KEYS.COOKIES.JUST_ESSENTIAL)}</SecondaryButtonRectangle>
                            <PrimaryButtonRectangleStyled onClick={() => handleClick("all")}>{t(TRANSLATION_KEYS.COOKIES.ACCEPT_ALL)}</PrimaryButtonRectangleStyled>
                        </ButtonBoxStyled>
                    </ContentBoxStyled>
                </ModalBoxStyled>
            ) : <></>}
        </>
    )
}

export default CookiesModal;
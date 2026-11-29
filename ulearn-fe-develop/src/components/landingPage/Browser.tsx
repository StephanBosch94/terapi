import { styled, experimental_sx as sx } from "@mui/material/styles";
import { COLORS, RADIUS, SHADOWS, TRANSITIONS } from "components/styles/constants/ColorsConstatnts";
import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { useTranslation } from "components/core/TranslationProvider";
import { TRANSLATION_KEYS } from "core/constants/translationConstants";
import { useAppDispatch } from "core/redux/reduxHooks";
import ErrorLarge from "components/core/error/ErrorLarge";
import { ScrollBoxStyled } from "components/styles/boxes/ScrollBoxStyled";
import H2Styled from "components/styles/typography/H2Styled";
import LeftArrowIcon from "assets/carret-left.svg";
import RightArrowIcon from "assets/carret-right.svg";
import H4Styled from "components/styles/typography/H4Styled";
import Box from "@mui/material/Box";
import { AnimatedContainer } from "components/styles/AnimatedContainerStyled";
import InjectIcon, { IconCategoryType } from "components/core/icons/InjectIcon";
import AuthModalProvider, { useAuthModalContext } from "components/modals/AuthModalProvider";
import { UserRoleEnum } from "core/constants/enums/UserRoleEnum";
import H5Styled from "components/styles/typography/H5Styled";

type ItemTextSizeType = "small" | "regular";
type DataType = { id: number, enumKey: string, nameKey: string, iconName: string, iconCategory: IconCategoryType, href: string }
export type BrowserPropsType = { bgColor: string, data: DataType[] | undefined, titleKey?: string, linkType?: "link" | "registration", itemTextSize?: ItemTextSizeType }

const BackgroundBoxStyled = styled(Box)(() => sx({
    backgroundColor: COLORS.BACKGROUND,
    padding: { xs: "64px 0px", md: "112px 0px" }
})) as typeof Box;

const ItemBoxStyled = styled(Box)(() => sx({
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
    border: `1px solid ${COLORS.BLACK_10}`,
    backgroundColor: COLORS.WHITE,
    borderRadius: RADIUS.LG,
    boxShadow: SHADOWS.XS,
    height: { xs: "220px", md: "260px" },
    width: { xs: "200px", md: "240px" },
    gap: "20px",
    padding: "20px",
    textAlign: "center",
    transition: TRANSITIONS.BASE,
    "::before": {
        content: '""',
        position: "absolute",
        inset: 0,
        background: "radial-gradient(120% 80% at 50% 0%, rgba(91,72,232,0.10) 0%, rgba(91,72,232,0) 60%)",
        opacity: 0,
        transition: "opacity 200ms"
    },
    ":hover": {
        cursor: "pointer",
        transform: "translateY(-4px)",
        borderColor: COLORS.PRIMARY_20,
        boxShadow: SHADOWS.MD,
        "::before": {
            opacity: 1
        },
        svg: {
            transform: "scale(5)"
        }
    }
})) as typeof Box;

const ItemIconBoxStyled = styled(Box)(() => sx({
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    svg: {
        transform: { xs: "scale(4)", md: "scale(4.5)" },
        transition: "all 0.3s ease-out"
    }
})) as typeof Box;

const ItemBoxInnerContainer = styled(Box)(() => sx({
    paddingTop: "32px",
    paddingBottom: "16px",
    display: "flex",
    justifyContent: "space-between",
    gap: "16px",
    "a": {
        textDecoration: "none",
        color: "inherit"
    }
})) as typeof Box;

const ArrowLeftBoxStyled = styled(Box)(() => sx({
    display: { xs: "none", md: "flex" },
    padding: "12px",
    border: `1px solid ${COLORS.BLACK_10}`,
    position: "absolute",
    backgroundColor: "rgba(255,255,255,0.9)",
    backdropFilter: "blur(8px)",
    boxShadow: SHADOWS.MD,
    borderRadius: "50%",
    zIndex: 100,
    top: "calc(50% + 24px)",
    left: "-20px",
    transition: TRANSITIONS.BASE,
    ":hover": {
        backgroundColor: COLORS.WHITE,
        borderColor: COLORS.PRIMARY_40,
        transform: "scale(1.06)",
        cursor: "pointer"
    }
})) as typeof Box;

const ArrowRightBoxStyled = styled(Box)(() => sx({
    display: { xs: "none", md: "flex" },
    padding: "12px",
    border: `1px solid ${COLORS.BLACK_10}`,
    position: "absolute",
    backgroundColor: "rgba(255,255,255,0.9)",
    backdropFilter: "blur(8px)",
    boxShadow: SHADOWS.MD,
    borderRadius: "50%",
    zIndex: 100,
    top: "calc(50% + 24px)",
    right: "-20px",
    transition: TRANSITIONS.BASE,
    ":hover": {
        backgroundColor: COLORS.WHITE,
        borderColor: COLORS.PRIMARY_40,
        transform: "scale(1.06)",
        cursor: "pointer"
    }
})) as typeof Box;

const IconBoxStyled = styled(Box)(() => sx({
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    svg: {
        color: COLORS.PRIMARY
    }
}))


const ItemBox = ({ iconName, nameKey, iconCategory, itemTextSize }: { iconName: string, nameKey: string, iconCategory: IconCategoryType, itemTextSize: ItemTextSizeType }) => {
    const { t } = useTranslation();

    return (
        <>
            <ItemIconBoxStyled>
                <InjectIcon category={iconCategory} iconName={iconName ?? ""} size={72} />
            </ItemIconBoxStyled>
            {itemTextSize === "regular" ? <H4Styled>{t(nameKey ?? "")}</H4Styled> : <></>}
            {itemTextSize === "small" ? <H5Styled>{t(nameKey ?? "")}</H5Styled> : <></>}
        </>
    )
}

const OptionalLink = ({ children, href }: { children: any, href: string | null | undefined }) => {
    return href && href.length ? <Link href={href}>{children}</Link> : <Box>{children}</Box>
}

const SubjectsBrowser = ({
    bgColor,
    data,
    titleKey = TRANSLATION_KEYS.SUBJECTS.SECTION_TITLE,
    linkType = "link",
    itemTextSize = "regular"
}: BrowserPropsType) => {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    const scrollableBoxRef = useRef<HTMLElement>(null);
    const scrollableItemBoxRef = useRef<HTMLElement>(null);
    const { setOpen } = useAuthModalContext();

    const handleClickRight = () => {
        if (!scrollableBoxRef.current || !scrollableItemBoxRef.current) return;
        var itemWidth = scrollableItemBoxRef.current.clientWidth;

        scrollableBoxRef.current.scrollBy({
            left: itemWidth,
            behavior: "smooth"
        })
    }

    const handleClickLeft = () => {
        if (!scrollableBoxRef.current || !scrollableItemBoxRef.current) return;
        var itemWidth = scrollableItemBoxRef.current.clientWidth;

        scrollableBoxRef.current.scrollBy({
            left: -itemWidth,
            behavior: "smooth"
        })
    }

    const handleLanguageBoxClick = () => {
        if (linkType !== "registration") return;
        setOpen(UserRoleEnum.Tutor, "registration");
    }

    return (
        <BackgroundBoxStyled sx={{ backgroundColor: bgColor }}>
            <AnimatedContainer >
                <Box sx={{ position: "relative" }}>
                    <H2Styled>{t(titleKey)}</H2Styled>
                    <ArrowLeftBoxStyled onClick={handleClickLeft}>
                        <IconBoxStyled><LeftArrowIcon /></IconBoxStyled>
                    </ArrowLeftBoxStyled>
                    <ScrollBoxStyled ref={scrollableBoxRef}>
                        <ItemBoxInnerContainer>
                            {!data ? <ErrorLarge /> : <></>}
                            {data ? data.map((x, idx) =>
                                <OptionalLink key={x.id!} href={linkType === "link" ? x.href : ""}>
                                    <ItemBoxStyled ref={idx === 0 ? scrollableItemBoxRef : null} onClick={handleLanguageBoxClick}>
                                        <ItemBox iconName={x.iconName} nameKey={x.nameKey} iconCategory={x.iconCategory} itemTextSize={itemTextSize} />
                                    </ItemBoxStyled>
                                </OptionalLink>
                            ) : <></>}
                        </ItemBoxInnerContainer>
                    </ScrollBoxStyled>
                    <ArrowRightBoxStyled onClick={handleClickRight}>
                        <IconBoxStyled><RightArrowIcon /></IconBoxStyled>
                    </ArrowRightBoxStyled>
                </Box>
            </AnimatedContainer >
        </BackgroundBoxStyled>
    )
}


const BrowserWithContexts = (props: BrowserPropsType) => (
    <AuthModalProvider>
        <SubjectsBrowser {...props} />
    </AuthModalProvider>
)

export default BrowserWithContexts;
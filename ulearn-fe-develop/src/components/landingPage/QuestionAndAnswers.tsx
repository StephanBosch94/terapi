import { styled, experimental_sx as sx } from "@mui/material/styles";
import { COLORS, FONTS, RADIUS, SHADOWS, TRANSITIONS } from "components/styles/constants/ColorsConstatnts";
import H2Styled from "components/styles/typography/H2Styled";
import PStyled from "components/styles/typography/PStyled";
import { TRANSLATION_KEYS } from "core/constants/translationConstants";
import { useTranslation } from "components/core/TranslationProvider";
import KeyboardArrowDownIcon from 'assets/caret-down.svg';
import React from "react";
import { QuestionAndAnswersType as QuestionAndAnswers } from "core/services/Types/AppTypes";
import Box from "@mui/material/Box";
import { AnimatedContainer } from "components/styles/AnimatedContainerStyled";

const BackgroundBoxStyled = styled(Box)(() => sx({
    backgroundColor: COLORS.BACKGROUND,
    padding: { xs: "64px 0px", md: "112px 0px" }
})) as typeof Box;

const LayoutBoxStyled = styled(Box)(() => sx({
    display: "grid",
    gridTemplateColumns: { xs: "1fr", md: "minmax(0, 5fr) minmax(0, 7fr)" },
    gap: { xs: "32px", md: "64px" },
    alignItems: "start"
})) as typeof Box;

const ListBoxStyled = styled(Box)(() => sx({
    display: "flex",
    flexDirection: "column",
    gap: "12px"
})) as typeof Box;

const ItemListStyled = styled(Box)(() => sx({
    display: "flex",
    width: "100%",
    flexDirection: "column",
    color: COLORS.BLACK,
    backgroundColor: COLORS.WHITE,
    borderRadius: RADIUS.LG,
    border: `1px solid ${COLORS.BLACK_10}`,
    boxShadow: SHADOWS.XS,
    transition: TRANSITIONS.BASE,
    overflow: "hidden",
    ":hover": {
        borderColor: COLORS.PRIMARY_20,
        boxShadow: SHADOWS.SM
    },
    "&.open": {
        borderColor: COLORS.PRIMARY_20,
        boxShadow: SHADOWS.MD
    }
})) as typeof Box;

const ItemFirstRowStyled = styled("button")(() => sx({
    display: "flex",
    width: "100%",
    flexFlow: "row noWrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "16px",
    padding: { xs: "18px 20px", md: "22px 24px" },
    border: "none",
    background: "transparent",
    font: "inherit",
    color: "inherit",
    textAlign: "left",
    cursor: "pointer",
    ":focus-visible": {
        outline: "none",
        boxShadow: `inset ${SHADOWS.FOCUS}`
    }
}));

const IconStyled = styled(Box)(() => sx({
    flex: "0 0 auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "32px",
    height: "32px",
    borderRadius: RADIUS.PILL,
    backgroundColor: COLORS.BLACK_5,
    color: COLORS.BLACK,
    transition: TRANSITIONS.BASE,
    "&.open": {
        backgroundColor: COLORS.PRIMARY,
        color: COLORS.WHITE,
        transform: "rotate(180deg)"
    }
})) as typeof Box;

const AnswerBoxStyled = styled(Box)(() => sx({
    display: "grid",
    gridTemplateRows: "0fr",
    transition: "grid-template-rows 240ms cubic-bezier(0.2, 0, 0, 1)",
    "&.open": {
        gridTemplateRows: "1fr"
    },
    "> div": {
        overflow: "hidden"
    }
})) as typeof Box;

const QuestionItem = ({ name, description, id }: { name: string, description: string, id: string }) => {
    const { t, tContains } = useTranslation();
    const [open, setOpen] = React.useState(false);
    const openClass = open ? "open" : "";

    return tContains(name) && tContains(description) && t(name) !== "" && t(description) !== "" ? (
        <ItemListStyled className={openClass}>
            <ItemFirstRowStyled type="button" aria-expanded={open} aria-controls={id} onClick={() => { setOpen(!open) }}>
                <Box component="span" sx={{ fontFamily: FONTS.DISPLAY, fontWeight: 600, letterSpacing: "-0.01em", fontSize: { xs: "1rem", md: "1.0625rem" } }}>{t(name)}</Box>
                <IconStyled className={openClass}><KeyboardArrowDownIcon /></IconStyled>
            </ItemFirstRowStyled>
            <AnswerBoxStyled id={id} className={openClass} aria-hidden={!open}>
                <div>
                    <PStyled sx={{ padding: { xs: "0 20px 20px", md: "0 64px 24px 24px" } }}>{t(description)}</PStyled>
                </div>
            </AnswerBoxStyled>
        </ItemListStyled>
    ) : <></>
}

const QuestionAndAnswers = ({ questionsAndAnswers, bgColor }: { questionsAndAnswers: QuestionAndAnswers[], bgColor: string }) => {
    const { t } = useTranslation();
    return (
        <BackgroundBoxStyled sx={{ backgroundColor: bgColor }}>
            <AnimatedContainer>
                <LayoutBoxStyled>
                    <Box sx={{ position: { md: "sticky" }, top: { md: "96px" } }}>
                        <H2Styled>{t(TRANSLATION_KEYS.STUDENT_QUESTION_AND_ANSWERS.SECTION_TITLE)}</H2Styled>
                    </Box>
                    <ListBoxStyled>
                        {questionsAndAnswers.map((key, index) => <React.Fragment key={index}><QuestionItem id={`faq-answer-${index}`} name={key.nameKey} description={key.descriptionKey} /></React.Fragment>)}
                    </ListBoxStyled>
                </LayoutBoxStyled>
            </AnimatedContainer>
        </BackgroundBoxStyled>
    )
}
export default QuestionAndAnswers;

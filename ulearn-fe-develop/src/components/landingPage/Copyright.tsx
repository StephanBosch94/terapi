import { styled, experimental_sx as sx } from "@mui/material/styles";
import { COLORS } from "components/styles/constants/ColorsConstatnts";
import React from "react";
import { TRANSLATION_KEYS } from "core/constants/translationConstants";
import { useTranslation } from "components/core/TranslationProvider";
import Body1Styled from "components/styles/typography/Body1Styled";
import Box from "@mui/material/Box";
import { ContainerStyled } from "components/styles/ContainerStyled";

const BackgroundBoxStyled = styled(Box)(() => sx({
    backgroundColor: COLORS.WHITE,
    borderTop: `1px solid ${COLORS.BLACK_10}`,
    padding: "20px 0px"
})) as typeof Box;

const Copyright = () => {
    const { t } = useTranslation();
    return (
        <BackgroundBoxStyled>
            <ContainerStyled>
                <Box sx={{ width: "100%", display: "flex", justifyContent: "center" }}>
                    <Body1Styled sx={{ color: COLORS.BLACK_40, fontSize: "0.8125rem" }}>{t(TRANSLATION_KEYS.COPYRIGHT.TITLE)}</Body1Styled>
                </Box>
            </ContainerStyled>
        </BackgroundBoxStyled>
    )
}
export default Copyright;

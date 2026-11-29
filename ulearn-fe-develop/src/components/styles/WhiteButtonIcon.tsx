import Button from "@mui/material/Button";
import { experimental_sx as sx, styled } from "@mui/system";
import React from "react";
import { COLORS, RADIUS, TRANSITIONS } from "./constants/ColorsConstatnts";

export const WhiteIconButtonStyled = styled(Button)(() => sx({
  display: "flex",
  padding: "8px 16px",
  color: COLORS.BLACK,
  gap: "8px",
  backgroundColor: COLORS.WHITE,
  border: `1px solid ${COLORS.BLACK_10}`,
  borderRadius: RADIUS.PILL,
  transition: TRANSITIONS.BASE,
  fontWeight: "600",
  marginRight: "8px",
  width: { xs: "100%", md: "auto" },
  textDecoration: "none",
  fontSize: "0.9375rem",
  alignItems: "center",
  ":hover": {
    backgroundColor: COLORS.BLACK_2,
    borderColor: COLORS.BLACK_40,
    cursor: "pointer"
  }
})) as typeof Button;

export const WhiteIconButton = ({ text, icon }: { text: string, icon: JSX.Element }) => {
  return (
    <WhiteIconButtonStyled>{icon}{text}</WhiteIconButtonStyled>
  )
}

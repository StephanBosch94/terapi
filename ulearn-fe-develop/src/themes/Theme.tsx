import { createTheme } from "@mui/material/styles";
import { COLORS, FONTS, RADIUS, SHADOWS, TRANSITIONS } from "components/styles/constants/ColorsConstatnts";

export const appTheme = createTheme({
  palette: {
    primary: {
      main: COLORS.PRIMARY,
      light: COLORS.PRIMARY_10,
      dark: COLORS.PRIMARY_HOVER,
      contrastText: COLORS.WHITE,
    },
    secondary: {
      main: COLORS.GREEN,
      light: COLORS.GREEN_10,
      dark: COLORS.GREEN_HOVER,
      contrastText: COLORS.WHITE,
    },
    error: {
      main: COLORS.RED,
    },
    success: {
      main: COLORS.GREEN,
    },
    text: {
      primary: COLORS.BLACK,
      secondary: COLORS.BLACK_60,
    },
    divider: COLORS.BLACK_10,
    background: {
      default: COLORS.WHITE,
      paper: COLORS.WHITE,
    },
    customGray: {
      main: COLORS.BLACK_60
    },
    customWhite: {
      main: COLORS.BLACK_5
    },
    forms: {
      main: COLORS.BLACK_2
    }
  },

  shape: {
    borderRadius: 12,
  },

  shadows: [
    "none",
    SHADOWS.XS,
    SHADOWS.SM,
    SHADOWS.SM,
    SHADOWS.MD,
    ...Array(20).fill(SHADOWS.MD),
  ] as any,

  components: {
    MuiButtonBase: {
      defaultProps: {
        disableRipple: false,
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
          letterSpacing: "-0.005em",
          borderRadius: RADIUS.PILL,
          transition: TRANSITIONS.BASE,
          "&.Mui-focusVisible": {
            boxShadow: SHADOWS.FOCUS,
          },
        },
        outlined: {
          textTransform: "none",
        },
        text: {
          textTransform: "none",
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          transition: TRANSITIONS.BASE,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        rounded: {
          borderRadius: RADIUS.LG,
        },
        outlined: {
          borderColor: COLORS.BLACK_10,
        },
      },
    },
    MuiPopover: {
      styleOverrides: {
        paper: {
          borderRadius: RADIUS.MD,
          border: `1px solid ${COLORS.BLACK_10}`,
          boxShadow: SHADOWS.LG,
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          borderRadius: RADIUS.MD,
          border: `1px solid ${COLORS.BLACK_10}`,
          boxShadow: SHADOWS.LG,
        },
        list: {
          padding: "6px",
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          borderRadius: RADIUS.SM,
          fontSize: "0.875rem",
          minHeight: "40px",
          "&:hover": {
            backgroundColor: COLORS.BLACK_5,
          },
          "&.Mui-selected, &.Mui-selected:hover": {
            backgroundColor: COLORS.PRIMARY_10,
            color: COLORS.PRIMARY,
          },
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: RADIUS.XL,
          boxShadow: SHADOWS.LG,
        },
      },
    },
    MuiBackdrop: {
      styleOverrides: {
        root: {
          "&:not(.MuiBackdrop-invisible)": {
            backgroundColor: "rgba(16,18,35,0.45)",
            backdropFilter: "blur(6px)",
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: RADIUS.MD,
          backgroundColor: COLORS.WHITE,
          transition: TRANSITIONS.BASE,
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: COLORS.BLACK_10,
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: COLORS.BLACK_40,
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: COLORS.PRIMARY,
            borderWidth: "1px",
          },
          "&.Mui-focused": {
            boxShadow: SHADOWS.FOCUS,
          },
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: COLORS.BLACK,
          borderRadius: RADIUS.SM,
          fontSize: "0.75rem",
          fontWeight: 500,
          padding: "6px 10px",
        },
        arrow: {
          color: COLORS.BLACK,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: RADIUS.PILL,
          fontWeight: 500,
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
        },
      },
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          "&:before": { display: "none" },
        },
      },
    },
    MuiSkeleton: {
      styleOverrides: {
        root: {
          backgroundColor: COLORS.BLACK_5,
        },
        rounded: {
          borderRadius: RADIUS.MD,
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          borderRadius: RADIUS.PILL,
        },
        bar: {
          borderRadius: RADIUS.PILL,
        },
      },
    },
  },

  typography: {
    pSm: {
      fontSize: 14,
    },
    fontFamily: FONTS.BODY,
    h1: { fontFamily: FONTS.DISPLAY, letterSpacing: "-0.02em", lineHeight: 1.05 },
    h2: { fontFamily: FONTS.DISPLAY, letterSpacing: "-0.018em", lineHeight: 1.1 },
    h3: { fontFamily: FONTS.DISPLAY, letterSpacing: "-0.02em", lineHeight: 1.2 },
    h4: { fontFamily: FONTS.DISPLAY, letterSpacing: "-0.015em", lineHeight: 1.3 },
    h5: { fontFamily: FONTS.DISPLAY, letterSpacing: "-0.01em" },
    button: { fontFamily: FONTS.BODY },
  }
});

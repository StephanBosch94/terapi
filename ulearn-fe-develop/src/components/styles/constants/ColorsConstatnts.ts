// Design tokens — 2026 refresh.
// Keys are kept stable so every existing usage picks up the new palette.
export const COLORS = {
  PRIMARY: 'rgb(91,72,232)',
  PRIMARY_LIGHT: 'rgb(239,237,254)',
  PRIMARY_HOVER: 'rgb(74,55,214)',
  PRIMARY_DARK: 'rgb(46,32,150)',
  PRIMARY_5: 'rgb(247,246,255)',
  PRIMARY_10: 'rgb(239,237,254)',
  PRIMARY_20: 'rgb(222,217,253)',
  PRIMARY_40: 'rgb(190,181,249)',
  ACCENT: 'rgb(255,128,82)',
  ACCENT_10: 'rgb(255,239,231)',
  LIME: 'rgb(201,242,107)',
  WHITE: 'rgb(255,255,255)',
  BLACK: 'rgb(16,18,35)',
  BLACK_80: 'rgb(55,59,79)',
  BLACK_60: 'rgb(96,100,122)',
  BLACK_40: 'rgb(150,154,172)',
  BLACK_10: 'rgb(231,232,240)',
  BLACK_5: 'rgb(243,244,248)',
  BLACK_2: 'rgb(250,250,252)',
  RED_10: 'rgb(254,234,235)',
  RED: 'rgb(224,46,61)',
  RED_HOVER: 'rgb(196,30,46)',
  GREEN: 'rgb(16,172,104)',
  GREEN_10: 'rgb(231,248,240)',
  GREEN_20: 'rgb(205,242,224)',
  GREEN_HOVER: 'rgb(11,145,87)',
  SHADOW_PRIMARY: 'rgb(91,72,232)',
  BACKGROUND: 'rgb(248,247,252)',
  BLUE_LIGHT: 'rgb(235,243,255)',
  BLUE: 'rgb(91,72,232)',
  YELLOW_LIGHT: 'rgb(255,247,224)',
  GREEN_LIGHT: 'rgb(231,248,240)'
} as const

export const RADIUS = {
  XS: '6px',
  SM: '10px',
  MD: '14px',
  LG: '20px',
  XL: '28px',
  PILL: '999px'
} as const

export const SHADOWS = {
  XS: '0 1px 2px rgba(16,18,35,0.06)',
  SM: '0 1px 2px rgba(16,18,35,0.04), 0 2px 8px rgba(16,18,35,0.04)',
  MD: '0 2px 4px rgba(16,18,35,0.04), 0 12px 32px -8px rgba(16,18,35,0.10)',
  LG: '0 4px 8px rgba(16,18,35,0.04), 0 24px 64px -16px rgba(16,18,35,0.18)',
  PRIMARY: '0 1px 2px rgba(46,32,150,0.25), 0 8px 24px -6px rgba(91,72,232,0.55)',
  FOCUS: '0 0 0 4px rgba(91,72,232,0.18)'
} as const

export const FONTS = {
  DISPLAY: 'var(--font-display), var(--font-body), system-ui, sans-serif',
  BODY: 'var(--font-body), system-ui, sans-serif'
} as const

export const GRADIENTS = {
  PRIMARY: 'linear-gradient(135deg, rgb(108,84,255) 0%, rgb(91,72,232) 45%, rgb(62,44,196) 100%)',
  HERO_MESH: 'radial-gradient(60% 60% at 85% 10%, rgba(91,72,232,0.16) 0%, rgba(91,72,232,0) 70%), radial-gradient(45% 50% at 5% 90%, rgba(255,128,82,0.12) 0%, rgba(255,128,82,0) 70%), radial-gradient(40% 40% at 50% 50%, rgba(201,242,107,0.10) 0%, rgba(201,242,107,0) 70%)',
  DARK_SECTION: 'radial-gradient(80% 120% at 100% 0%, rgba(108,84,255,0.55) 0%, rgba(108,84,255,0) 60%), radial-gradient(60% 90% at 0% 100%, rgba(255,128,82,0.35) 0%, rgba(255,128,82,0) 60%), rgb(16,18,35)'
} as const

export const TRANSITIONS = {
  BASE: 'all 180ms cubic-bezier(0.2, 0, 0, 1)'
} as const

type ColorsKeys = keyof typeof COLORS;

export const getColor = (color: typeof COLORS[ColorsKeys], opacity: number = 1) => {
  return `${color.replace(')', '').replace('rgb', 'rgba')},${opacity})`
}

export function RGBAToHexA(r: number, g: number, b: number, a: number): string {
  let rStr = r.toString(16);
  let gStr = g.toString(16);
  let bStr = b.toString(16);
  let aStr = Math.round(a * 255).toString(16);

  if (rStr.length == 1)
    rStr = "0" + r;
  if (gStr.length == 1)
    gStr = "0" + g;
  if (bStr.length == 1)
    bStr = "0" + b;
  if (aStr.length == 1)
    aStr = "0" + a;

  return "#" + rStr + gStr + bStr + aStr;
}

export const rgbaToHex = (value: string): string => {
  const split = value.replace('rgba(', '').replace(')', '').split(',').map((x, idx) => parseFloat(x));
  return RGBAToHexA(split[0], split[1], split[2], split[3]);
}
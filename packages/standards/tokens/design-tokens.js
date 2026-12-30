/**
 * RDS Group & Avelora Interior Solutions — Canonical Design Tokens
 * Pure JS ES Module consumed by apps/web (public + Ant Design admin) and Tailwind CSS 4.
 */

export const RDS_CORPORATE_COLORS = Object.freeze({
  charcoal: '#17191D',
  charcoalElevated: '#20242B',
  charcoalSoft: '#2A3039',
  steelBlue: '#253B55',
  steelBlueHover: '#1D2F45',
  steelBlueLight: '#335073',
  steelMist: '#E9EEF4',
  silverGrey: '#A7ADB4',
  slateMuted: '#5B6470',
  slateBody: '#3E4652',
  gold: '#D4AF37',
  goldAccessibleLight: '#8C6D14', // >= 4.5:1 on white/off-white for text/icons
  goldSoftBg: '#FBF6E6',
  white: '#FFFFFF',
  offWhite: '#F4F3EF',
  stoneBorder: '#DDDBD4',
  darkBorder: '#2E343E',
  success: '#1E6B45',
  warning: '#9A6300',
  danger: '#A62828',
});

export const AVELORA_COLORS = Object.freeze({
  cream: '#F7F3EC',
  travertine: '#EAE2D6',
  linenSurface: '#FFFFFF',
  walnut: '#6E4F3A',
  walnutHover: '#583E2C',
  espresso: '#261E19',
  espressoElevated: '#332923',
  clayMuted: '#63564B',
  sandBorder: '#D8CEC0',
  darkSandBorder: '#463A32',
  brass: '#B8924A',
  brassAccessibleLight: '#7D5E22', // >= 4.5:1 on cream/white
  warmWhite: '#FCFBF8',
});

export const TYPOGRAPHY = Object.freeze({
  fonts: {
    heading: "'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    body: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    mono: "ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace",
  },
  scale: {
    displayHero: {
      clamp: 'clamp(2.5rem, 5.2vw, 4.75rem)',
      lineHeight: 1.04,
      letterSpacing: '-0.03em',
      weight: 700,
    },
    h1: {
      clamp: 'clamp(2.125rem, 4vw, 3.5rem)',
      lineHeight: 1.08,
      letterSpacing: '-0.025em',
      weight: 700,
    },
    h2: {
      clamp: 'clamp(1.75rem, 3vw, 2.625rem)',
      lineHeight: 1.14,
      letterSpacing: '-0.02em',
      weight: 600,
    },
    h3: {
      clamp: 'clamp(1.375rem, 2vw, 1.75rem)',
      lineHeight: 1.24,
      letterSpacing: '-0.015em',
      weight: 600,
    },
    h4: {
      clamp: 'clamp(1.125rem, 1.3vw, 1.25rem)',
      lineHeight: 1.35,
      letterSpacing: '-0.01em',
      weight: 600,
    },
    bodyLg: { size: '1.125rem', lineHeight: 1.65, weight: 400 },
    body: { size: '1rem', lineHeight: 1.65, weight: 400 },
    bodySm: { size: '0.875rem', lineHeight: 1.55, weight: 400 },
    eyebrow: {
      size: '0.75rem',
      lineHeight: 1.2,
      letterSpacing: '0.16em',
      weight: 600,
      transform: 'uppercase',
    },
  },
});

export const LAYOUT = Object.freeze({
  containerMaxWidth: '1360px',
  containerNarrowWidth: '960px',
  gridColumns: 12,
  gutter: {
    mobile: '16px',
    tablet: '24px',
    desktop: '32px',
  },
  sectionPaddingY: {
    mobile: '64px',
    tablet: '88px',
    desktop: '120px',
  },
  radii: {
    none: '0px',
    xs: '2px',
    sm: '4px',
    md: '6px',
  },
  breakpoints: {
    xs: 360, // Small mobile
    sm: 640, // Mobile
    md: 768, // Tablet
    lg: 1024, // Laptop
    xl: 1280, // Standard desktop
    '2xl': 1536, // Large desktop
  },
  zIndex: {
    base: 0,
    sticky: 20,
    header: 40,
    drawer: 50,
    modal: 60,
    lightbox: 70,
    toast: 80,
  },
});

export const MOTION = Object.freeze({
  durations: {
    fast: 0.2,
    normal: 0.4,
    editorial: 0.75,
    hero: 1.0,
  },
  easings: {
    architectural: [0.22, 1, 0.36, 1],
    subtleOut: [0.16, 1, 0.3, 1],
    gsapArchitectural: 'power3.out',
    gsapSmooth: 'power2.inOut',
  },
});

/**
 * Ant Design v5/v6 theme configuration for the integrated /admin/* CMS.
 * Keeps admin styling visually unified with RDS Corporate branding.
 */
export const ADMIN_ANTD_THEME = Object.freeze({
  token: {
    colorPrimary: RDS_CORPORATE_COLORS.steelBlue,
    colorInfo: RDS_CORPORATE_COLORS.steelBlue,
    colorSuccess: RDS_CORPORATE_COLORS.success,
    colorWarning: RDS_CORPORATE_COLORS.warning,
    colorError: RDS_CORPORATE_COLORS.danger,
    colorBgLayout: RDS_CORPORATE_COLORS.offWhite,
    colorBgContainer: RDS_CORPORATE_COLORS.white,
    colorTextBase: RDS_CORPORATE_COLORS.charcoal,
    colorBorder: RDS_CORPORATE_COLORS.stoneBorder,
    borderRadius: 4,
    fontFamily: TYPOGRAPHY.fonts.body,
    fontFamilyCode: TYPOGRAPHY.fonts.mono,
  },
  components: {
    Layout: {
      siderBg: RDS_CORPORATE_COLORS.charcoal,
      headerBg: RDS_CORPORATE_COLORS.white,
    },
    Menu: {
      darkItemBg: RDS_CORPORATE_COLORS.charcoal,
      darkItemSelectedBg: RDS_CORPORATE_COLORS.steelBlue,
      darkItemSelectedColor: RDS_CORPORATE_COLORS.white,
      darkItemColor: RDS_CORPORATE_COLORS.silverGrey,
    },
    Button: {
      borderRadius: 2,
      controlHeight: 38,
    },
    Table: {
      headerBg: RDS_CORPORATE_COLORS.offWhite,
      headerColor: RDS_CORPORATE_COLORS.charcoal,
      borderColor: RDS_CORPORATE_COLORS.stoneBorder,
    },
  },
});

export const DESIGN_TOKENS = Object.freeze({
  rds: RDS_CORPORATE_COLORS,
  avelora: AVELORA_COLORS,
  typography: TYPOGRAPHY,
  layout: LAYOUT,
  motion: MOTION,
  adminAntdTheme: ADMIN_ANTD_THEME,
});

export default DESIGN_TOKENS;

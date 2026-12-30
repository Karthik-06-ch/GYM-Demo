export const THEME = {
  colors: {
    nearBlack: '#0D1014',
    inkSlate: '#151A21',
    lightBg: '#F2F4F8',
    whiteCard: '#FFFFFF',
    greyText: '#8A94A6',
    greyTextAccessibleLight: '#5E6778',
    accentOrange: '#FF4D1F',
    accentOrangeHover: '#E63D12',
    darkTealTint: '#0A1E24',
    borderLight: 'rgba(13, 16, 20, 0.10)',
    borderDark: 'rgba(255, 255, 255, 0.10)',
    textOnDark: '#FFFFFF',
    textOnLight: '#0D1014',
  },
  fonts: {
    heading: "'Archivo', sans-serif",
    body: "'Inter', sans-serif",
    mono: "'JetBrains Mono', monospace",
  },
  radii: {
    card: '16px',
    pill: '9999px',
  },
} as const;

export type ThemeConfig = typeof THEME;

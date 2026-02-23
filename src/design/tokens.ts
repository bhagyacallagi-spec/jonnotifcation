export const colors = {
  background: '#F7F6F3',
  text: '#111111',
  accent: '#8B0000',
  success: '#4F6F52',
  warning: '#B38728',
  borderSubtle: '#D4D0C8',
} as const

export const spacing = {
  xs: 8,
  sm: 16,
  md: 24,
  lg: 40,
  xl: 64,
} as const

export const radii = {
  md: 8,
} as const

export const typography = {
  fonts: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    serif: "'Georgia', 'Times New Roman', serif",
  },
  sizes: {
    body: 16,
    bodyLarge: 18,
    headingSm: 20,
    headingMd: 24,
    headingLg: 32,
    headingXl: 40,
  },
  lineHeights: {
    body: 1.7,
    heading: 1.3,
  },
} as const

export const transitions = {
  fast: '150ms ease-in-out',
  medium: '200ms ease-in-out',
} as const


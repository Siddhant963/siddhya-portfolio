import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background:              '#101416',
        surface:                 '#101416',
        'surface-dim':           '#101416',
        'surface-navy':          '#0D1B2A',
        'deep-navy':             '#0A1128',
        'surface-container':     '#1d2022',
        'surface-container-low': '#191c1e',
        'surface-container-high':'#272a2d',
        'surface-container-highest':'#323538',
        'electric-blue':         '#0066FF',
        'primary-container':     '#0066ff',
        'on-primary-container':  '#f8f7ff',
        primary:                 '#b3c5ff',
        'accent-teal':           '#00C9A7',
        secondary:               '#41e4c0',
        'on-surface':            '#e0e3e6',
        'on-surface-variant':    '#c2c6d8',
        'on-background':         '#e0e3e6',
        outline:                 '#8c90a1',
        'outline-variant':       '#424656',
        error:                   '#ffb4ab',
      },
      fontFamily: {
        sora:  ['var(--font-sora)', 'sans-serif'],
        inter: ['var(--font-inter)', 'sans-serif'],
      },
      maxWidth: {
        'site': '1280px',
      },
      spacing: {
        'section': '120px',
        'gutter':  '24px',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
}

export default config

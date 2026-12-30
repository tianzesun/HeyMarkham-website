import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // The AydenAIT Solutions palette, shared with aydenait.com (src/index.css there).
        // primary: the company accent (cyan). 600 is the light theme's accent, 300 the night theme's.
        primary: {
          50: '#ecfbfe',
          100: '#cff4fb',
          200: '#9be9f6',
          300: '#4cd3ea',
          400: '#22b8d4',
          500: '#0b7d94',
          600: '#08687f',
          700: '#054b5c',
          800: '#063a47',
          900: '#0f1013',
          950: '#08090b',
        },
        // slate: the company's near-neutral greys in place of Tailwind's blue-tinted slate.
        // 50 is the day paper, 200 the rule, 500 muted text, 600 body text, 950 the night stage.
        slate: {
          50: '#fafafa',
          100: '#f1f2f4',
          200: '#e2e4e8',
          300: '#c9cdd3',
          400: '#9aa0a9',
          500: '#60666f',
          600: '#3f434a',
          700: '#2a2d33',
          800: '#18191e',
          900: '#0f1013',
          950: '#08090b',
        },
        // Status colours (DESIGN.md "Status"): only to report a real state, never as accents.
        // done: a confirmed state (Tailwind's emerald). caution: warnings and errors (Tailwind's amber). The site has no red.
        done: {
          50: '#ecfdf5',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
        },
        caution: {
          50: '#fffbeb',
          200: '#fde68a',
          400: '#fbbf24',
          700: '#b45309',
          900: '#78350f',
          950: '#451a03',
        },
        // paper: the day page. Same value as Tailwind's white, named here so the palette is complete in one file.
        white: '#ffffff',
        // glow: the company's night violet, inside the AydenAIT logo's gradient only.
        glow: '#9682ff',
      },
      fontFamily: {
        sans: ['"Mona Sans Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Mona Sans Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono Variable"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config

import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      spacing: {
        inset: 'var(--inset)',
        gutter: 'var(--gutter)',
        section: 'var(--section-gap)',
      },
      fontSize: {
        copy: '0.9375rem',
        card: ['1.3125rem', '1.25'],
        role: ['1.625rem', '1.15'],
        section: ['2rem', '1.1'],
      },
      fontFamily: {
        display: ['var(--font-display)', 'Impact', 'sans-serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      colors: {
        background: 'var(--background)',
        raised: 'var(--raised)',
        panel: 'var(--panel)',
        line: 'var(--line)',
        foreground: 'var(--foreground)',
        muted: 'var(--muted)',
        acid: 'var(--acid)',
        sky: 'var(--sky)',
      },
    },
  },
}

export default config

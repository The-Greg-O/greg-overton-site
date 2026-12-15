import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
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

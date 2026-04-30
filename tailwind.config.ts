import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'cadre-bg':     '#F7F5F2',
        'cadre-surface':'#FFFFFF',
        'cadre-border': '#EAEAEA',
        'cadre-text':   '#111111',
        'cadre-muted':  '#666666',
        'cadre-accent': '#E05A4F',
      },
      borderRadius: {
        'xl2': '14px',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config

import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './content/**/*.ts'],
  // These class names are built from a bug's id at runtime, so Tailwind
  // cannot see them in the source and would otherwise drop their styles.
  safelist: ['bug--apos', 'bug--nan', 'bug--flaky', 'bug--overlap', 'bug--epoch'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        ink: 'var(--text)',
        muted: 'var(--muted)',
        faint: 'var(--faint)',
        line: 'var(--border)',
        violet: 'var(--violet)',
        blue: 'var(--blue)',
        cyan: 'var(--cyan)',
        pink: 'var(--pink)',
        green: 'var(--green)',
        amber: 'var(--amber)',
        red: 'var(--red)',
      },
      fontFamily: {
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config

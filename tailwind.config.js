/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class', '[data-theme="dark"]'],
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'surface-page': 'var(--canvas-bg)',
        'surface-panel': 'var(--surface-panel)',
        'surface-subtle': 'var(--surface-subtle)',
        'surface-sunken': 'var(--surface-sunken)',
        'surface-glass': 'var(--surface-glass)',
        'border-hairline': 'var(--border-hairline)',
        'border-strong': 'var(--border-strong)',
        'ink-primary': 'var(--ink-primary)',
        'ink-muted': 'var(--ink-muted)',
        'ink-subtle': 'var(--ink-subtle)',
        'ink-inverse': 'var(--ink-inverse)',
        'accent-primary': 'var(--accent-primary)',
        'accent-select': 'var(--accent-select)',
        'accent-verify': 'var(--accent-verify)',
        rule: 'var(--border-hairline)',
        accent: 'var(--accent-primary)',
      },
      boxShadow: {
        studio: 'var(--shadow-surface)',
        float: 'var(--shadow-float)',
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'ui-sans-serif', 'system-ui', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        editorial: ['"Fraunces Variable"', 'ui-serif', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
}

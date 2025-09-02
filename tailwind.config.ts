import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/styles/**/*.css',
    './src/sections/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0b0b0f',
        panel: '#121218',
        text: '#f2f5f7',
        muted: '#9aa4ad',
        accent: {
          cyan: '#00ffe1',
          orange: '#ff9f43',
        },
      },
      boxShadow: {
        soft: '0 10px 30px rgba(0,0,0,0.35)',
        glow: '0 0 20px rgba(0,255,225,0.25)',
      },
      borderColor: {
        glow: 'rgba(0,255,225,0.35)',
      },
    },
  },
  plugins: [],
}

export default config

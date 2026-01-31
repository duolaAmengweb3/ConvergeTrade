import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#0C0F12', // 墨色 - Deep ink
          secondary: '#15191E', //  lighter ink
          tertiary: '#1F2429', // e.g. card backgrounds
          paper: '#F7F4ED', // 宣纸 - Rice paper
        },
        text: {
          primary: '#EFECE5', // 纸白
          secondary: '#8C9196', // 也就是墨灰
          muted: '#5C6166',
        },
        accent: {
          vermilion: '#C04851', // 朱砂 - Cinnabar/Vermilion
          bronze: '#C9A962', // 铜 - used to be gold, kept close but renamed intent
          jade: '#588C7E', // 黛绿 - Deep Jade
          indigo: '#30475E', // 靛青
          gold: '#D4AF37', // 鎏金
        },
        border: '#2A3036',
      },
      fontFamily: {
        serif: ['Noto Serif SC', 'serif'],
        calligraphy: ['Zhi Mang Xing', 'Ma Shan Zheng', 'cursive'],
        cursive: ['Long Cang', 'cursive'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 3s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config

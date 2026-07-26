
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: { geist: ['Geist','sans-serif'], mono: ['Geist Mono','monospace'] },
      colors: {
        beige: '#F2EBDA',
        ink: '#050505',
        accent: '#FFA114',
        line: '#D5CEBD',
        orangeDeep: '#C4621A'
      }
    }
  },
  plugins: []
}

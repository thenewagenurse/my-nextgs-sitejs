import type { Config } from 'tailwindcss'
const config: Config = {
  content: ["./pages/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: { fontFamily: { montserrat: ['Montserrat','ui-sans-serif','system-ui','sans-serif'] }}},
  plugins: [],
}
export default config;
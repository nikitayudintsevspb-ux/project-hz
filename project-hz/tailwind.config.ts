import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { hz: { bg: "#10100d", panel: "#191913", gold: "#c5a45b", cream: "#eee7d7", muted: "#a6a08f" } }, fontFamily: { serif: ["Georgia", "serif"] } } },
  plugins: []
};
export default config;

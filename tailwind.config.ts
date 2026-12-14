import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { ink: "#090909", panel: "#121212", gold: "#D6AE55", muted: "#929292" } } },
  plugins: []
};
export default config;

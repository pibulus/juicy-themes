import { type Config } from "tailwindcss";

export default {
  content: [
    "{routes,islands,components}/**/*.{ts,tsx}",
    "../src/**/*.{ts,tsx}",
    "../theme-system/**/*.{ts,tsx}",
  ],
} satisfies Config;
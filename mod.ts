/**
 * 🎨 Juicy Themes - Drop-in theme widget for Deno/Fresh apps
 *
 * A beautiful, minimal theme switcher with vintage controls.
 * Just two tasteful presets + smart random generation.
 *
 * @example Basic usage:
 * ```tsx
 * import { JuicyThemes } from "https://deno.land/x/juicy_themes/mod.ts";
 *
 * export default function App() {
 *   return (
 *     <div>
 *       <JuicyThemes />
 *       <YourContent />
 *     </div>
 *   );
 * }
 * ```
 */

// Main widget component
export { default as JuicyThemes } from "./src/JuicyThemes.tsx";

// Theme system utilities
export { createThemeSystem, RandomThemeGenerator } from "./theme-system/mod.ts";
export type { Theme, ThemeSystemConfig } from "./theme-system/mod.ts";

// Poline-powered palette generation
export { generatePolinePalette } from "./theme-system/poline.ts";
export type { PolinePaletteOptions } from "./theme-system/poline.ts";

// Default themes
export {
  generateJuicyRandomTheme,
  themes as defaultThemes,
} from "./src/themes.ts";

// Configuration helper
export { createJuicyConfig } from "./src/config.ts";

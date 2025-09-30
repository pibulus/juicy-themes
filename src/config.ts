import type { ThemeSystemConfig } from "../theme-system/mod.ts";

/**
 * Helper to create custom Juicy Themes configuration
 *
 * @example
 * ```ts
 * const myConfig = createJuicyConfig({
 *   themes: [
 *     {
 *       name: "MY LIGHT",
 *       base: "#FFFFFF",
 *       secondary: "#F0F0F0",
 *       accent: "#FF0000",
 *       text: "#000000",
 *       border: "#000000"
 *     },
 *     {
 *       name: "MY DARK",
 *       base: "#000000",
 *       secondary: "#111111",
 *       accent: "#00FF00",
 *       text: "#FFFFFF",
 *       border: "#FFFFFF"
 *     }
 *   ],
 *   defaultTheme: "MY LIGHT"
 * });
 * ```
 */
export function createJuicyConfig(
  options: Partial<ThemeSystemConfig>,
): ThemeSystemConfig {
  return {
    themes: options.themes || [],
    defaultTheme: options.defaultTheme || options.themes?.[0]?.name ||
      "DEFAULT",
    storageKey: options.storageKey || "juicy-theme",
    randomEnabled: options.randomEnabled ?? true,
    cssPrefix: options.cssPrefix || "--color",
    ...options,
  };
}

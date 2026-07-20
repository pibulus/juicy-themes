// 🎨 Default Juicy Themes
// Three carefully tuned themes + smart random generation

import type { Theme, ThemeSystemConfig } from "../theme-system/mod.ts";
import { RandomThemeGenerator } from "../theme-system/mod.ts";

// Light theme - Vintage Cream
export const vintageCream: Theme = {
  name: "VINTAGE CREAM",
  vibe: "warm nostalgia",
  base: "linear-gradient(135deg, #FDFCF8 0%, #FFF9F3 100%)",
  secondary: "#FFE8CC",
  accent: "#FF6B9D",
  text: "#2C2825",
  textSecondary: "#6B5D54",
  border: "#2C2825",
  cssVars: {
    "--color-base-solid": "#FDFCF8",
    "--shadow-soft": "rgba(139, 90, 43, 0.1)",
    "--highlight": "#FFD3B6",
  },
};

// Dark theme - Terminal Dusk
export const terminalDusk: Theme = {
  name: "TERMINAL DUSK",
  vibe: "midnight hacker",
  base: "#0A0B0F",
  secondary: "#15171F",
  accent: "#00FF88",
  text: "#00FF88",
  textSecondary: "#00CC6A",
  border: "#00FF88",
  cssVars: {
    "--color-base-solid": "#0A0B0F",
    "--shadow-glow": "0 0 20px rgba(0, 255, 136, 0.3)",
    "--terminal-amber": "#FFB000",
    "--terminal-blue": "#00B4D8",
  },
};

// Dark theme - Srcery (ported from srcery-colors/srcery-terminal)
// Faithful terminal-scheme port: true blacks are source-accurate, not fleet chrome
export const srcery: Theme = {
  name: "SRCERY",
  vibe: "occult terminal",
  base: "#1C1B19", // srcery gray1 - the obsidian slab
  secondary: "#262522", // srcery gray2 - raised stone
  accent: "#EF2F27", // srcery red - the fire
  text: "#FCE8C3", // srcery bright_white - candlelit parchment
  textSecondary: "#917E6B", // srcery bright_black - warm ash
  border: "#FF5F00", // srcery orange - ember edges
  cssVars: {
    "--color-base-solid": "#1C1B19",
    "--shadow-glow": "0 0 20px rgba(239, 47, 39, 0.25)", // smoldering red aura
    "--srcery-hard-black": "#121110", // black (index 0)
    "--srcery-red": "#EF2F27",
    "--srcery-green": "#519F50",
    "--srcery-yellow": "#FBB829",
    "--srcery-blue": "#2C78BF",
    "--srcery-magenta": "#E02C6D",
    "--srcery-cyan": "#0AAEB3",
    "--srcery-orange": "#FF5F00",
    "--srcery-bright-orange": "#FF8700",
    "--srcery-bright-magenta": "#FF5C8F",
    "--srcery-bright-cyan": "#2BE4D0",
  },
};

// Random theme generator
export function generateJuicyRandomTheme(preferLight: boolean = true): Theme {
  const isLight = preferLight;
  const randomTheme = RandomThemeGenerator.generateHarmonicTheme(
    isLight ? "light" : "dark",
  );

  // Fun vibes for random themes
  const vibes = [
    "electric dreams",
    "soft rebellion",
    "neon garden",
    "vapor wave",
    "sunset overdrive",
    "digital rain",
    "candy shop",
    "retro future",
    "cosmic dust",
    "pixel party",
    "chrome dreams",
    "pastel punk",
  ];

  randomTheme.name = "RANDOM";
  randomTheme.vibe = vibes[Math.floor(Math.random() * vibes.length)];

  // Add CSS variables
  randomTheme.cssVars = {
    "--color-base-solid": randomTheme.base.includes("gradient")
      ? randomTheme.base.match(/#[0-9A-Fa-f]{6}/)?.[0] || randomTheme.base
      : randomTheme.base,
    "--shadow-brutal": `4px 4px 0 ${randomTheme.border}`,
  };

  return randomTheme;
}

// Default configuration
export const juicyConfig: ThemeSystemConfig = {
  themes: [vintageCream, terminalDusk, srcery],
  defaultTheme: "VINTAGE CREAM",
  storageKey: "juicy-theme",
  randomEnabled: true,
  cssPrefix: "--color",
};

// Export themes array for easy access
export const themes = [vintageCream, terminalDusk, srcery];

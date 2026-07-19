// 🌈 Poline-powered palette generation
// Seeds a harmonious Theme from 1-2 anchor colors using poline's
// curved HSL interpolation (meodai/poline) instead of hand-picked hues.

import { Poline } from "poline";
import type { Theme } from "./mod.ts";

export interface PolinePaletteOptions {
  /** Second anchor color as a hex string. Defaults to a hue rotated +130° from the seed. */
  seedTwo?: string;
  /** "light" keeps base/secondary pale for pastel-punk UI; "dark" inverts lightness. */
  mode?: "light" | "dark";
  name?: string;
  vibe?: string;
}

// Hex -> [h(0-360), s(0-1), l(0-1)], the tuple shape poline's anchorColors expect.
function hexToHslTuple(hex: string): [number, number, number] {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  const l = (max + min) / 2;
  let s = 0;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      default:
        h = ((r - g) / d + 4) / 6;
    }
  }

  return [h * 360, s, l];
}

function hslToHex(h: number, s: number, l: number): string {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0, g = 0, b = 0;

  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];

  const toHex = (v: number) =>
    Math.round((v + m) * 255).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

/**
 * Generate a harmonious Theme by walking poline's color curve between
 * one or two seed hex colors. Pastel-punk defaults: pale base/secondary,
 * punchy-but-never-red accent, dark readable text.
 *
 * @example
 * ```ts
 * const theme = generatePolinePalette("#FF6B9D");
 * const theme2 = generatePolinePalette("#8B5CF6", { seedTwo: "#4ECDC4", mode: "dark" });
 * ```
 */
export function generatePolinePalette(
  seed: string,
  options: PolinePaletteOptions = {},
): Theme {
  const { mode = "light", name = "POLINE", vibe = "curve-generated" } = options;

  const [h1, s1, l1] = hexToHslTuple(seed);
  const seedTwoHue = options.seedTwo
    ? hexToHslTuple(options.seedTwo)[0]
    : (h1 + 130) % 360; // split-complementary-ish drift when no 2nd seed given

  const anchorTwo: [number, number, number] = options.seedTwo
    ? hexToHslTuple(options.seedTwo)
    : [seedTwoHue, s1, l1];

  // 5 points: base, secondary, accent, text, border
  const poline = new Poline({
    anchorColors: [[h1, s1, l1], anchorTwo],
    numPoints: 3,
    invertedLightness: mode === "dark",
  });

  const [p0, p1, p2, p3, p4] = poline.colors;
  const isLight = mode === "light";

  // Clamp lightness per slot so the result stays legible + pastel-punk,
  // regardless of what lightness the seeds happened to carry.
  const base = isLight
    ? hslToHex(p0[0], Math.min(p0[1], 0.35), 0.97)
    : hslToHex(p0[0], Math.min(p0[1], 0.4), 0.08);
  const secondary = isLight
    ? hslToHex(p1[0], Math.max(p1[1], 0.4), 0.85)
    : hslToHex(p1[0], Math.max(p1[1], 0.3), 0.16);
  const accent = hslToHex(p2[0], Math.max(p2[1], 0.55), isLight ? 0.55 : 0.62);
  const text = isLight
    ? hslToHex(p3[0], Math.max(p3[1], 0.4), 0.2)
    : hslToHex(p3[0], Math.max(p3[1], 0.3), 0.82);
  const border = isLight
    ? hslToHex(p4[0], Math.max(p4[1], 0.4), 0.3)
    : hslToHex(p4[0], Math.max(p4[1], 0.35), 0.65);

  return { name, vibe, base, secondary, accent, text, border };
}

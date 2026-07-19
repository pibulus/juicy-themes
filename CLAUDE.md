# CLAUDE.md - Juicy Themes

## 📁 Project Overview

**Juicy Themes** is a drop-in theme system for Deno/Fresh applications with vintage effects and intelligent random generation. Born from asciifier-web's theme-system-modular branch, it evolved into a universal, reusable theme widget.

## 🎨 Core Features

1. **Drop-in Widget**: Single `<JuicyThemes />` component handles everything
2. **Two Perfect Presets**: Vintage Cream (light) and Terminal Dusk (dark)
3. **Smart Random Generation**:
   - 80% curated palettes (15 dark + 15 light)
   - 20% algorithmic generation using color harmony (analogous, triadic, complementary, split-complementary)
4. **Vintage Effects**:
   - Grain texture (SVG noise filter)
   - Scanlines (CSS gradients that invert based on theme darkness)
   - Adjustable sliders for both effects
5. **localStorage Persistence**: Theme and vintage settings auto-save
6. **CSS Variables**: All colors exposed as `--color-*` variables

## 🏗 Architecture

### Directory Structure
```
juicy-themes/
├── src/
│   ├── JuicyThemes.tsx       # Main widget component
│   └── themes.ts              # Theme definitions and random generator
├── theme-system/
│   └── mod.ts                 # Core theme engine (reusable!)
├── demo/
│   ├── routes/index.tsx       # Demo page showcasing all UI elements
│   ├── islands/ThemeWidget.tsx # Widget wrapper for demo
│   └── main.tsx               # Fresh app entry
└── README.md
```

### Key Components

**theme-system/mod.ts** (Universal Theme Engine):
- `ThemeSystem` class: Core theme management
- `RandomThemeGenerator` class: Smart random theme generation
- 15 curated dark palettes with multi-color harmony
- 15 curated light palettes with 3-color friction
- Algorithmic fallback using HSL color space

**src/JuicyThemes.tsx** (Widget):
- Theme picker dropdown
- Random theme button
- Vintage controls (grain/scan sliders)
- Click-outside dropdown closing
- localStorage integration

**src/themes.ts**:
- Default theme definitions (Vintage Cream, Terminal Dusk)
- Random theme generator wrapper
- Configuration object for ThemeSystem

## 🎯 The 3-Color Friction Breakthrough

**Key Discovery**: Light themes were flat because they were monochromatic (all colors from same hue). Dark themes felt alive because they used split-complementary color architecture.

**Solution Applied**:
- **Base/Secondary**: One hue family (cream, sky, mint backgrounds)
- **Accent/Text/Border**: Contrasting hue family (pink, orange, cyan, purple)
- This creates the "cyberpunk gradient friction" that makes themes pop

**Examples**:
- Hot Pink Dream: Cream bg + magenta text + violet-red borders
- Turquoise Pop: White bg + dark cyan text + cyan borders
- Risograph Pink+Yellow: Yellow bg + dark pink text (2-ink print aesthetic!)

## 🛠 Development Commands

```bash
# Development (port 8004)
deno task demo

# Type checking
deno task check

# Format code
deno fmt

# Production build
deno task build
```

## 🎨 Theme System Usage

### Basic Usage
```tsx
import { JuicyThemes } from "./src/JuicyThemes.tsx";

export default function App() {
  return (
    <div>
      <JuicyThemes />
      {/* Your app content */}
    </div>
  );
}
```

### Advanced Configuration
```tsx
import { JuicyThemes } from "./src/JuicyThemes.tsx";
import { customThemes } from "./my-themes.ts";

export default function App() {
  return (
    <JuicyThemes
      themes={customThemes}
      showRandom={true}
      showVintageControls={true}
      storageKey="my-app-theme"
      onThemeChange={(theme) => console.log("Theme changed:", theme)}
      buttonText="THEMES"
      position="left"
    />
  );
}
```

### CSS Variables Available
```css
--color-base       /* Background color (60%) */
--color-secondary  /* Card/section color (30%) */
--color-accent     /* CTA/highlight color (10%) */
--color-text       /* Primary text */
--color-border     /* Border color */
```

## 🎨 Creating Custom Themes

### Theme Interface
```typescript
interface Theme {
  name: string;
  vibe: string;
  base: string;      // Main background (can be gradient)
  secondary: string; // Cards/sections
  accent: string;    // CTAs/highlights
  text: string;      // Primary text
  border: string;    // Borders
  cssVars?: Record<string, string>; // Additional CSS variables
}
```

### Example Custom Theme
```typescript
const myTheme: Theme = {
  name: "SUNSET GLOW",
  vibe: "warm gradient stack",
  base: "linear-gradient(135deg, #FFE8CC 0%, #FFCCBC 100%)",
  secondary: "#FFCCBC",
  accent: "#FF6D00", // Bold orange
  text: "#BF360C",   // Dark orange (from accent family)
  border: "#E64A19", // Medium orange (from accent family)
  cssVars: {
    "--shadow-brutal": "4px 4px 0 #E64A19",
  },
};
```

## 🔬 Random Theme Generation Details

### Curated Palettes (80% of generations)
- **15 dark palettes**: Cyberpunk mix, Matrix duo, Vaporwave trinity, etc.
- **15 light palettes**: Hot pink dream, Turquoise pop, Coral punch, etc.
- All light palettes follow 3-color friction architecture

### Algorithmic Generation (20% of generations)
- Uses color harmony algorithms (analogous, triadic, complementary, split-complementary)
- Light themes: Base/secondary in one hue, accent/text/border in contrasting hue
- Dark themes: Similar split-complementary approach
- HSL color space for precise control

## 🎭 Vintage Effects System

### Grain Effect
- SVG noise filter with fractal turbulence
- Adjustable opacity (0-50%)
- Mix-blend-mode: overlay
- Positioned as fixed overlay (z-index: 9999)

### Scanline Effect
- CSS repeating-linear-gradient
- Adjustable opacity (0-20%)
- Automatically inverts for dark themes (white lines on dark, black on light)
- 3px line, 3px gap pattern

### Implementation
```tsx
// Grain layer (in your app root)
<div
  id="grain-layer"
  style={{
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    zIndex: 9999,
    opacity: 0.08,
    backgroundImage: `url("data:image/svg+xml,...")`,
    mixBlendMode: "overlay",
  }}
/>

// Scanline layer
<div
  id="scan-layer"
  style={{
    position: "fixed",
    // ... similar fixed positioning
    opacity: 0.03,
    background: `repeating-linear-gradient(...)`,
  }}
/>
```

## 🚀 Deployment Notes

### Deno Deploy
```bash
# First deployment (adds project ID to deno.json)
deployctl deploy --production --token=$DENO_DEPLOY_TOKEN

# Subsequent deployments
deno task build
deployctl deploy --prod
```

### NPM Package (Future)
- Export as standalone package
- Include TypeScript types
- Provide usage examples

## 🐛 Common Issues & Solutions

### Issue: Vintage effects not showing
**Solution**: Ensure grain-layer and scan-layer divs exist in your app root

### Issue: Theme not persisting
**Solution**: Check localStorage permissions, verify storageKey prop

### Issue: Random themes look flat
**Solution**: This was fixed! All themes now use 3-color friction

### Issue: Dropdown not closing on outside click
**Solution**: Ensure React ref is properly attached to dropdown container

## 📚 Key Files Reference

### theme-system/mod.ts
- Lines 210-333: Dark curated palettes
- Lines 335-458: Light curated palettes (with 3-color friction)
- Lines 460-501: generateHarmonicTheme() - main random generator
- Lines 503-568: Color harmony algorithms and HSL conversion

### src/JuicyThemes.tsx
- Lines 47-67: Theme initialization and localStorage loading
- Lines 69-102: Vintage effects update logic
- Lines 104-121: Outside click handling
- Lines 128-150: Random theme generation

### demo/routes/index.tsx
- Lines 6-45: Grain and scanline effect layers
- Lines 47-236: Full UI showcase (forms, buttons, badges, alerts, etc.)

## 🎯 Next Steps

1. Test random theme quality across many generations
2. Consider adding more curated palettes inspired by reference images
3. Maybe add theme export/import functionality
4. Consider screenshot-to-theme generator using color extraction
5. Publish as NPM/JSR package for wider Fresh ecosystem adoption

---

**Built with**: Deno 2.0, Fresh, Preact, Tailwind CSS
**License**: MIT (intended)
**Status**: 85% ready, hot momentum 🔥
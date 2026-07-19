# 🔧 TINKER.md - Juicy Themes Quick Reference

*For when you haven't touched this in 6 months and need to change something NOW*

**ADHD MODE**: This is a Deno MODULE/LIBRARY, not an app. Jump to [QUICK WINS](#-quick-wins---80-of-what-youll-change) to edit themes.

---

## 🚀 START HERE - RUN THE DAMN THING

### Test the Demo
```bash
# STACK: DENO MODULE
deno task demo
# Opens demo server at http://localhost:8080
```

### Run Tests
```bash
deno task test
```

### Health Check
```bash
deno task check    # Format, lint, type check
```

---

## 📁 FILE MAP - WHERE SHIT LIVES

```
juicy-themes/
├── mod.ts                 # Main export file (entry point)
├── src/
│   ├── JuicyThemes.tsx   # Widget component (THE THING)
│   ├── themes.ts         # Theme definitions (COLORS HERE)
│   └── config.ts         # Configuration helper
├── theme-system/          # Theme engine/generator
├── demo/                  # Demo HTML files
└── demo-server.ts        # Demo server
```

### The Files You'll Actually Touch:
1. **src/themes.ts** - Theme color definitions (add/edit themes here)
2. **src/JuicyThemes.tsx** - Widget UI component
3. **src/config.ts** - Configuration options
4. **mod.ts** - Exports (add new exports here)
5. **demo-server.ts** - Test server for previewing changes

---

## 🎯 QUICK WINS - 80% OF WHAT YOU'LL CHANGE

### 1. Add a New Theme
```
File: src/themes.ts
Line 8-22: vintageCream theme (light)
Line 25-40: terminalDusk theme (dark)

Add new theme (copy either template):
export const mytheme: Theme = {
  name: "MY THEME",           // Uppercase for UI
  vibe: "your vibe here",     // Short description
  base: "#FFFFFF",            // Background (can be gradient)
  secondary: "#F5F5F5",       // Secondary background
  accent: "#FF00FF",          // Accent color (buttons, highlights)
  text: "#000000",            // Primary text color
  textSecondary: "#666666",   // Secondary text color
  border: "#000000",          // Border color
  cssVars: {                  // Optional CSS variables
    "--color-base-solid": "#FFFFFF",
    "--shadow-soft": "rgba(0, 0, 0, 0.1)",
  },
};

Line 89: Add to themes array: export const themes = [vintageCream, terminalDusk, mytheme];
```

### 2. Change Default Themes
```
File: src/themes.ts
Line 8-22: vintageCream (light) - Cream bg (#FDFCF8) + pink accent (#FF6B9D)
Line 25-40: terminalDusk (dark) - Black bg (#0A0B0F) + green terminal (#00FF88)

Edit colors directly in these objects
Change cssVars to add custom CSS properties
```

### 3. Modify Widget Appearance
```
File: src/JuicyThemes.tsx
Line 22-30: Component props (showRandom, showVintageControls, position, etc.)
Line 43-44: Vintage sliders (grain and scan levels)

Widget controls:
- showRandom: true/false - Show random theme button
- showVintageControls: true/false - Show grain/scan sliders
- position: "left" | "right" - Dropdown position
- buttonText: Custom button text instead of theme name

Example usage:
<JuicyThemes
  showRandom={false}
  showVintageControls={false}
  position="left"
/>
```

### 4. Change Random Theme Generation
```
File: src/themes.ts
Line 43-76: generateJuicyRandomTheme() function
Line 50-63: Vibe labels (electric dreams, soft rebellion, neon garden, etc.)

Edit vibes array to add your own flavor text
Function uses theme-system/mod.ts RandomThemeGenerator for colors
80% curated palettes, 20% algorithmic (analogous, triadic, complementary)
```

---

## 🔧 COMMON TWEAKS

### Add a New Theme Preset
```bash
# 1. Open src/themes.ts
# 2. Add new theme to themes array:
{
  id: "sunset",
  name: "Sunset Vibes",
  colors: {
    primary: "#FF6B6B",
    secondary: "#FFE66D",
    accent: "#FF8E53",
    background: "#FFF9F0",
    text: "#2C3E50"
  }
}
# 3. Test: deno task demo
```

### Publish New Version
```bash
# 1. Update version in deno.json
# 2. Commit and push to GitHub:
git add .
git commit -m "chore: bump version to X.X.X"
git push

# 3. Create git tag:
git tag vX.X.X
git push --tags

# Module auto-publishes to deno.land/x/juicy_themes
```

### Test in Another Project
```bash
# Import from local path during development:
import { JuicyThemes } from "../juicy-themes/mod.ts";

# Or test from GitHub (before publishing):
import { JuicyThemes } from "https://raw.githubusercontent.com/pibulus/juicy-themes/main/mod.ts";
```

### Change Widget Position
```bash
File: src/JuicyThemes.tsx
Look for: position classes (fixed, top-4, right-4, etc.)
Change: Positioning to bottom-left, center, etc.
Example: fixed top-4 right-4 → fixed bottom-4 left-4
```

---

## 💥 WHEN SHIT BREAKS - TOP 3 FIXES

### 1. Demo Won't Run
```bash
# Check dependencies:
deno cache --reload mod.ts

# Try demo again:
deno task demo
```

### 2. Import Errors in Other Projects
```bash
# Verify exports in mod.ts
# Make sure everything exported is correct

# Test imports:
deno check mod.ts
```

### 3. TypeScript Errors
```bash
# Run type check:
deno task check

# Common fix - update Preact types:
# Check imports section in deno.json
```

---

## 🚦 DEPLOYMENT - SHIP IT

### Publishing to deno.land/x
```bash
# 1. Make sure code is clean:
deno task check

# 2. Update version in deno.json

# 3. Commit and push to GitHub:
git add .
git commit -m "feat: new feature"
git push

# 4. Create version tag:
git tag v1.0.1
git push --tags

# 5. Module appears at:
# https://deno.land/x/juicy_themes@v1.0.1
```

### Using in Projects
```tsx
// In your Fresh/Deno app:
import { JuicyThemes } from "https://deno.land/x/juicy_themes@v1.0.0/mod.ts";

export default function App() {
  return (
    <div>
      <JuicyThemes />
      {/* Your app content */}
    </div>
  );
}
```

---

## 🎨 THEME STRUCTURE CHEAT SHEET

Every theme needs these properties:
```typescript
{
  id: string,           // Unique identifier (kebab-case)
  name: string,         // Display name
  colors: {
    primary: string,    // Main brand color (hex)
    secondary: string,  // Secondary color
    accent: string,     // Accent/highlight color
    background: string, // Background color
    text: string        // Text color
    // Add more as needed
  }
}
```

---

## 📝 NOTES FOR FUTURE PABLO

- **This is a MODULE**: Not a standalone app - import into Fresh/Deno projects
- **Architecture**:
  - `theme-system/mod.ts` = Universal theme engine (reusable!)
  - `src/JuicyThemes.tsx` = Widget component (Preact)
  - `src/themes.ts` = Theme definitions + random generator
- **Demo server**: `deno task demo` (port 8080) - Full UI test page
- **Theme persistence**: localStorage with customizable key (default: "juicy-theme")
- **Random themes**: 80% curated (15 dark + 15 light), 20% algorithmic
- **3-Color Friction**: Light themes use contrasting hues (base vs accent) for pop
  - Example: Cream bg (#FDFCF8) + Pink accent (#FF6B9D)
- **Vintage effects**:
  - Grain: SVG noise filter (line 43 in JuicyThemes.tsx)
  - Scanlines: CSS gradients that invert based on theme darkness
  - Both adjustable with sliders, saved to localStorage
- **CSS Variables**: All colors exposed as `--color-*` vars (configurable prefix)
- **No build step**: Pure Deno/TypeScript, ESM imports
- **Publishing**: GitHub tag → auto-publish to deno.land/x/juicy_themes

### Pablo's Module Quirks:
- **Two themes only** by design (vintageCream + terminalDusk) - more = decision fatigue
- **Random button** for exploration without overwhelming choices
- **Vintage controls** (grain/scan) for retro aesthetic control
- **Preact** (not React) for Fresh compatibility - smaller bundle
- **Line 80-86**: juicyConfig object = default configuration
- **Born from asciifier-web** theme-system-modular branch - battle-tested

---

## 🎸 TLDR - COPY PASTE ZONE

```bash
# Test widget visually
deno task demo

# Add new theme
# Edit: src/themes.ts (add to themes array)

# Change widget UI
# Edit: src/JuicyThemes.tsx

# Publish new version
# 1. Update version in deno.json
# 2. git commit + git tag vX.X.X + git push --tags

# When broken
deno cache --reload mod.ts
deno task check
```

**Quick paths:**
- Themes: `src/themes.ts`
- Widget UI: `src/JuicyThemes.tsx`
- Exports: `mod.ts`
- Config: `src/config.ts`

---

*Generated for Juicy Themes - Drop-in theme widget for Deno/Fresh apps 🎨*

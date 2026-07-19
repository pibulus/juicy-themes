# Glossary - Juicy Themes

## Components
- `JuicyThemes` - Main theme widget with dropdown, random button, vintage controls (src/JuicyThemes.tsx)

## Core Modules
- `ThemeSystem` - Core theme management class (theme-system/mod.ts)
- `RandomThemeGenerator` - Smart random theme generation (theme-system/mod.ts)
- `themes.ts` - Default theme definitions (Vintage Cream, Terminal Dusk) (src/themes.ts)
- `config.ts` - Configuration object for ThemeSystem (src/config.ts)

## Key Functions
- `generateHarmonicTheme()` - Main random theme generator (theme-system/mod.ts)
- Color harmony algorithms - Analogous, triadic, complementary, split-complementary (theme-system/mod.ts)

## Core Concepts
- **Drop-in Widget** - Single `<JuicyThemes />` component handles everything
- **Two Perfect Presets** - Vintage Cream (light), Terminal Dusk (dark)
- **Smart Random Generation** - 80% curated palettes (15 dark + 15 light), 20% algorithmic
- **3-Color Friction Architecture** - Base/secondary in one hue, accent/text/border in contrasting hue
- **Vintage Effects** - Grain (SVG noise filter), scanlines (CSS gradients that auto-invert)
- **CSS Variables** - `--color-base`, `--color-secondary`, `--color-accent`, `--color-text`, `--color-border`
- **localStorage Persistence** - Theme and vintage settings auto-save
- **Curated Palettes** - 15 dark (cyberpunk, matrix, vaporwave), 15 light (hot pink dream, turquoise pop, coral punch)

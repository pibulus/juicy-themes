# 🎨 Juicy Themes

Drop-in theme widget for Deno/Fresh apps. Three tasteful presets, vintage controls, smart random generation.

![Juicy Themes interactive demo showing preset controls and color swatches](screenshots/hero.png)

## What You Get

- **Minimal dropdown widget** - Just an emoji button that opens a theme panel
- **Three perfect presets** - VINTAGE CREAM (light), TERMINAL DUSK (dark), and SRCERY (occult terminal)
- **Smart random themes** - Generates harmonically balanced color schemes
- **Vintage controls** - Film grain and scan line sliders
- **Zero dependencies** - Just Preact and CSS variables
- **Fully customizable** - Use your own themes, hide controls, position anywhere

## Quick Start

```tsx
import { JuicyThemes } from "https://deno.land/x/juicy_themes/mod.ts";

export default function App() {
  return (
    <div>
      <nav>
        <JuicyThemes />  {/* That's it! */}
      </nav>
      <YourContent />
    </div>
  );
}
```

## Installation Options

### Option 1: Deno Module (Recommended)
```tsx
import { JuicyThemes } from "https://deno.land/x/juicy_themes/mod.ts";
```

### Option 2: Copy the Source
Just copy the `src/` and `theme-system/` folders into your project.

## Setup Vintage Effects

Add these layers to your `_app.tsx` for grain and scanline effects:

```tsx
// routes/_app.tsx
export default function App({ Component }) {
  return (
    <html>
      <body>
        {/* Grain effect */}
        <div id="grain-layer" style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 9999,
          opacity: 0.08,
          backgroundImage: `url("data:image/svg+xml,...")`, // See example.tsx for full SVG
          mixBlendMode: "overlay",
        }} />

        {/* Scanlines */}
        <div id="scan-layer" style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 10000,
          opacity: 0.03,
          background: `repeating-linear-gradient(...)`, // See example.tsx
        }} />

        <Component />
      </body>
    </html>
  );
}
```

## Customization

### Basic Options

```tsx
<JuicyThemes
  buttonText="THEME"              // Custom button text
  position="left"                  // Dropdown position (left/right)
  showRandom={false}              // Hide random button
  showVintageControls={false}     // Hide grain/scan sliders
  storageKey="my-app-theme"       // Custom localStorage key
  onThemeChange={(theme) => {}}   // Theme change callback
/>
```

### Custom Themes

```tsx
const myThemes = [
  {
    name: "LIGHT",
    base: "#FFFFFF",
    secondary: "#F0F0F0",
    accent: "#FF0000",
    text: "#000000",
    border: "#000000"
  },
  {
    name: "DARK",
    base: "#000000",
    secondary: "#111111",
    accent: "#00FF00",
    text: "#FFFFFF",
    border: "#FFFFFF"
  }
];

<JuicyThemes themes={myThemes} />
```

## CSS Variables

The widget sets these CSS variables you can use anywhere:

```css
:root {
  --color-base: /* Background color */
  --color-secondary: /* Card/section backgrounds */
  --color-accent: /* Buttons, links, highlights */
  --color-text: /* Main text color */
  --color-border: /* Border color */
}
```

Use them in your styles:

```css
.my-card {
  background: var(--color-secondary);
  color: var(--color-text);
  border: 2px solid var(--color-border);
}
```

## Features

- **Smart scanline inversion** - Light scanlines on dark themes, dark on light
- **localStorage persistence** - Remembers user's theme choice
- **Click-outside to close** - Dropdown closes when clicking elsewhere
- **Smooth transitions** - All color changes animate nicely
- **TypeScript support** - Full type definitions included
- **Mobile friendly** - Touch-optimized controls

## Examples

See `example.tsx` for complete integration examples including:
- Basic usage
- Custom configuration
- Custom themes
- Multiple instances

## License

MIT - Use it however you want!

---

Built with 80/20 energy by @pibulus
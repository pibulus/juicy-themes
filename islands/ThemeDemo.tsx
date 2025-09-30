import { useState, useEffect } from "preact/hooks";
import { themes } from "../utils/themes.ts";

export default function ThemeDemo() {
  const [currentTheme, setCurrentTheme] = useState(0);
  const [grainLevel, setGrainLevel] = useState(0.08);
  const [scanLevel, setScanLevel] = useState(0.03);

  // Apply theme on change
  useEffect(() => {
    const theme = themes[currentTheme];
    const root = document.documentElement;

    // Apply colors
    if (theme.base.includes("gradient")) {
      root.style.setProperty("--color-base-gradient", theme.base);
      root.style.setProperty("--color-base", "#FAF9F6");
    } else {
      root.style.setProperty("--color-base", theme.base);
      root.style.setProperty("--color-base-gradient", theme.base);
    }
    root.style.setProperty("--color-secondary", theme.secondary);
    root.style.setProperty("--color-accent", theme.accent);
    root.style.setProperty("--color-text", theme.text);
    root.style.setProperty("--color-border", theme.border);

    // Update grain and scan effects
    const grainLayer = document.getElementById("grain-layer");
    const scanLayer = document.getElementById("scan-layer");

    if (grainLayer) {
      grainLayer.style.opacity = grainLevel.toString();
    }

    if (scanLayer) {
      scanLayer.style.opacity = scanLevel.toString();
      // Invert scanlines for dark themes
      const isDark = theme.name === "TERMINAL" || theme.base.includes("#1") || theme.base.includes("#0");
      const scanColor = isDark ? "255, 255, 255" : "0, 0, 0";
      scanLayer.style.background = `repeating-linear-gradient(
        0deg,
        rgba(${scanColor}, 0.2),
        rgba(${scanColor}, 0.2) 3px,
        transparent 3px,
        transparent 6px
      )`;
    }
  }, [currentTheme, grainLevel, scanLevel]);

  return (
    <div class="container mx-auto px-8 py-16 max-w-6xl">
      {/* Theme Controls */}
      <div class="bg-white/10 backdrop-blur rounded-xl p-8 border-4"
           style="border-color: var(--color-border); background: var(--color-secondary)">

        <h1 class="text-4xl font-bold mb-8" style="color: var(--color-text)">
          🎨 Juicy Themes Demo
        </h1>

        {/* Theme Selector */}
        <div class="mb-8">
          <label class="block mb-2 font-bold" style="color: var(--color-text)">
            Current Theme: {themes[currentTheme].name}
          </label>
          <div class="flex gap-2 flex-wrap">
            {themes.map((theme, i) => (
              <button
                key={i}
                onClick={() => setCurrentTheme(i)}
                class={`px-4 py-2 rounded-lg border-2 font-bold transition-all ${
                  i === currentTheme ? "scale-110" : ""
                }`}
                style={{
                  borderColor: i === currentTheme ? theme.accent : theme.border,
                  background: i === currentTheme ? theme.accent : theme.secondary,
                  color: i === currentTheme ? theme.base : theme.text,
                }}
              >
                {theme.name}
              </button>
            ))}
          </div>
        </div>

        {/* Vintage Controls */}
        <div class="space-y-4">
          <div>
            <label class="block mb-2 font-bold" style="color: var(--color-text)">
              Film Grain: {Math.round(grainLevel * 100)}%
            </label>
            <input
              type="range"
              min="0"
              max="0.3"
              step="0.01"
              value={grainLevel}
              onInput={(e) => setGrainLevel(parseFloat(e.currentTarget.value))}
              class="w-full"
              style="accent-color: var(--color-accent)"
            />
          </div>

          <div>
            <label class="block mb-2 font-bold" style="color: var(--color-text)">
              Scan Lines: {Math.round(scanLevel * 100)}%
            </label>
            <input
              type="range"
              min="0"
              max="0.1"
              step="0.005"
              value={scanLevel}
              onInput={(e) => setScanLevel(parseFloat(e.currentTarget.value))}
              class="w-full"
              style="accent-color: var(--color-accent)"
            />
          </div>
        </div>
      </div>

      {/* Demo Elements */}
      <div class="mt-12 space-y-8">
        {/* Cards */}
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="p-6 rounded-xl border-4"
               style="border-color: var(--color-border); background: var(--color-secondary)">
            <h3 class="text-xl font-bold mb-2" style="color: var(--color-text)">
              Card Component
            </h3>
            <p style="color: var(--color-text)">
              This uses the secondary color for background.
            </p>
          </div>

          <div class="p-6 rounded-xl border-4"
               style="border-color: var(--color-accent); background: var(--color-base)">
            <h3 class="text-xl font-bold mb-2" style="color: var(--color-accent)">
              Accent Border
            </h3>
            <p style="color: var(--color-text)">
              This shows the accent color usage.
            </p>
          </div>

          <div class="p-6 rounded-xl"
               style="background: var(--color-accent)">
            <h3 class="text-xl font-bold mb-2" style="color: var(--color-base)">
              Inverted Card
            </h3>
            <p style="color: var(--color-base)">
              Accent background with base text.
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div class="flex gap-4 flex-wrap">
          <button class="px-6 py-3 rounded-lg border-4 font-bold"
                  style="border-color: var(--color-border); background: var(--color-base); color: var(--color-text)">
            Default Button
          </button>
          <button class="px-6 py-3 rounded-lg border-4 font-bold"
                  style="border-color: var(--color-accent); background: var(--color-accent); color: var(--color-base)">
            Primary Button
          </button>
          <button class="px-6 py-3 rounded-lg border-4 font-bold"
                  style="border-color: var(--color-border); background: var(--color-secondary); color: var(--color-text)">
            Secondary Button
          </button>
        </div>

        {/* Text Samples */}
        <div class="space-y-4 p-6 rounded-xl border-4"
             style="border-color: var(--color-border); background: var(--color-secondary)">
          <h2 class="text-3xl font-bold" style="color: var(--color-text)">
            Typography Sample
          </h2>
          <p class="text-lg" style="color: var(--color-text)">
            Regular paragraph text using the text color.
          </p>
          <p class="text-lg" style="color: var(--color-accent)">
            Accent colored text for emphasis and links.
          </p>
          <div class="p-4 rounded" style="background: var(--color-base)">
            <code class="font-mono" style="color: var(--color-text)">
              const theme = getCurrentTheme();
            </code>
          </div>
        </div>
      </div>

      {/* Theme Info */}
      <div class="mt-12 p-6 rounded-xl border-4 font-mono text-sm"
           style="border-color: var(--color-border); background: var(--color-secondary); color: var(--color-text)">
        <div>Current Theme: {themes[currentTheme].name}</div>
        <div>Vibe: {themes[currentTheme].vibe}</div>
        <div>Base: {themes[currentTheme].base}</div>
        <div>Secondary: {themes[currentTheme].secondary}</div>
        <div>Accent: {themes[currentTheme].accent}</div>
        <div>Text: {themes[currentTheme].text}</div>
        <div>Border: {themes[currentTheme].border}</div>
      </div>
    </div>
  );
}
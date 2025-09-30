/**
 * Example: How to use Juicy Themes in your Fresh app
 *
 * Run this example:
 * deno run -A example.tsx
 */

import { Head } from "$fresh/runtime.ts";
import { JuicyThemes } from "./mod.ts";

export default function ExampleApp() {
  return (
    <>
      <Head>
        <title>My App with Juicy Themes</title>
        <link rel="stylesheet" href="/styles.css" />
      </Head>

      {/* IMPORTANT: Add these effect layers to your _app.tsx for vintage effects */}
      {/* Grain effect layer */}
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
          backgroundImage:
            `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='9' numOctaves='4' seed='5'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          mixBlendMode: "overlay",
        }}
      />

      {/* Scanlines effect layer */}
      <div
        id="scan-layer"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 10000,
          opacity: 0.03,
          background: `repeating-linear-gradient(
            0deg,
            rgba(0, 0, 0, 0.2),
            rgba(0, 0, 0, 0.2) 3px,
            transparent 3px,
            transparent 6px
          )`,
        }}
      />

      {/* Your app layout */}
      <div class="min-h-screen" style="background: var(--color-base)">
        <nav class="flex justify-between items-center p-4">
          <h1 class="text-2xl font-bold" style="color: var(--color-text)">
            My App
          </h1>

          {/* Drop in the Juicy Themes widget! */}
          <JuicyThemes />
        </nav>

        <main class="container mx-auto p-8">
          <div
            class="p-8 rounded-xl border-4"
            style="background: var(--color-secondary); border-color: var(--color-border)"
          >
            <h2 class="text-xl font-bold mb-4" style="color: var(--color-text)">
              Welcome!
            </h2>
            <p style="color: var(--color-text)">
              Your app now has beautiful themes with vintage controls. Try
              switching between themes or adjusting the grain and scan sliders!
            </p>
          </div>
        </main>
      </div>
    </>
  );
}

// Example with custom configuration
export function CustomExample() {
  return (
    <div class="min-h-screen" style="background: var(--color-base)">
      <JuicyThemes
        // Custom options
        buttonText="THEME"
        position="left"
        showRandom={false}
        showVintageControls={true}
        onThemeChange={(theme) => console.log("Theme changed to:", theme.name)}
      />

      <div class="p-8">
        <h1 style="color: var(--color-text)">Custom Configuration Example</h1>
      </div>
    </div>
  );
}

// Example with completely custom themes
export function CustomThemesExample() {
  const myThemes = [
    {
      name: "OCEAN",
      vibe: "deep sea",
      base: "#001F3F",
      secondary: "#003366",
      accent: "#00BFFF",
      text: "#FFFFFF",
      border: "#00BFFF",
    },
    {
      name: "FOREST",
      vibe: "nature walk",
      base: "#0B3D0B",
      secondary: "#145214",
      accent: "#90EE90",
      text: "#FFFFFF",
      border: "#90EE90",
    },
  ];

  return (
    <div class="min-h-screen" style="background: var(--color-base)">
      <JuicyThemes themes={myThemes} />
      <div class="p-8">
        <h1 style="color: var(--color-text)">Custom Themes Example</h1>
      </div>
    </div>
  );
}

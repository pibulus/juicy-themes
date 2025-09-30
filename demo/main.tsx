#!/usr/bin/env deno run -A

import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { JuicyThemes } from "../mod.ts";
import { render } from "preact-render-to-string";

function App() {
  return (
    <html>
      <head>
        <title>Juicy Themes Demo</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <script src="https://cdn.tailwindcss.com"></script>
        <style>{`
          body {
            transition: background 0.3s ease;
          }
        `}</style>
      </head>
      <body>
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

        {/* Main content */}
        <div class="min-h-screen" style="background: var(--color-base, #FDFCF8)">
          <nav class="flex justify-between items-center p-6 border-b-4" style="border-color: var(--color-border, #2C2825)">
            <h1 class="text-2xl font-bold font-mono" style="color: var(--color-text, #2C2825)">
              🎨 Juicy Themes Demo
            </h1>
            <JuicyThemes />
          </nav>

          <main class="container mx-auto p-8">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Card 1 */}
              <div
                class="p-6 rounded-xl border-4"
                style="background: var(--color-secondary, #FFE8CC); border-color: var(--color-border, #2C2825)"
              >
                <h2 class="text-xl font-bold mb-4" style="color: var(--color-text, #2C2825)">
                  Drop-in Widget
                </h2>
                <p style="color: var(--color-text, #2C2825)">
                  Just import and add {"<JuicyThemes />"} to your app.
                  It handles everything - themes, persistence, vintage effects.
                </p>
                <button
                  class="mt-4 px-4 py-2 rounded-lg font-bold"
                  style="background: var(--color-accent, #FF6B9D); color: var(--color-base, #FDFCF8); border: 2px solid var(--color-border, #2C2825)"
                >
                  Example Button
                </button>
              </div>

              {/* Card 2 */}
              <div
                class="p-6 rounded-xl border-4"
                style="background: var(--color-secondary, #FFE8CC); border-color: var(--color-border, #2C2825)"
              >
                <h2 class="text-xl font-bold mb-4" style="color: var(--color-text, #2C2825)">
                  Smart Features
                </h2>
                <ul class="space-y-2" style="color: var(--color-text, #2C2825)">
                  <li>✨ Two perfect presets</li>
                  <li>🎲 Smart random generation</li>
                  <li>📺 Vintage grain & scanlines</li>
                  <li>💾 localStorage persistence</li>
                  <li>🎨 CSS variables for everything</li>
                </ul>
              </div>

              {/* Card 3 - Full width */}
              <div
                class="md:col-span-2 p-6 rounded-xl border-4"
                style="background: var(--color-secondary, #FFE8CC); border-color: var(--color-border, #2C2825)"
              >
                <h2 class="text-xl font-bold mb-4" style="color: var(--color-text, #2C2825)">
                  Try It Out
                </h2>
                <p style="color: var(--color-text, #2C2825)" class="mb-4">
                  Click the theme button in the top right to switch between themes.
                  Adjust the vintage sliders to control grain and scanline intensity.
                  Hit the random button to generate harmonically balanced color schemes.
                </p>
                <div class="flex gap-4 flex-wrap">
                  <div class="px-4 py-2 rounded" style="background: var(--color-accent, #FF6B9D); color: var(--color-base, #FDFCF8)">
                    Accent Color
                  </div>
                  <div class="px-4 py-2 rounded" style="background: var(--color-text, #2C2825); color: var(--color-base, #FDFCF8)">
                    Text Color
                  </div>
                  <div class="px-4 py-2 rounded border-2" style="background: var(--color-base, #FDFCF8); color: var(--color-text, #2C2825); border-color: var(--color-border, #2C2825)">
                    Base Color
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>

        {/* Client-side hydration script */}
        <script type="module" dangerouslySetInnerHTML={{ __html: `
          import { hydrate } from "https://esm.sh/preact@10.22.0";
          import { JuicyThemes } from "../mod.ts";

          // Re-render the widget client-side for interactivity
          const widgetContainer = document.querySelector('.juicy-themes-widget');
          if (widgetContainer) {
            hydrate(JuicyThemes(), widgetContainer.parentElement, widgetContainer);
          }
        `}} />
      </body>
    </html>
  );
}

const handler = (req: Request): Response => {
  const html = render(<App />);
  return new Response("<!DOCTYPE html>" + html, {
    headers: { "content-type": "text/html; charset=utf-8" },
  });
};

console.log("🎨 Juicy Themes Demo running at http://localhost:8002");
await serve(handler, { port: 8002 });
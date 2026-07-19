#!/usr/bin/env -S deno run -A

import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { serveDir } from "https://deno.land/std@0.224.0/http/file_server.ts";
import { generatePolinePalette, JuicyThemes } from "./mod.ts";
import { render } from "https://esm.sh/preact-render-to-string@6.5.0";
import { h } from "https://esm.sh/preact@10.22.0";

const PORT = 8003;

// A few seed pairs to show off poline's curve-based generation.
// Pure SSR swatches — no client JS needed to see the palettes.
const POLINE_SEEDS: Array<[string, string?]> = [
  ["#FF6B9D", "#FFD166"], // pink -> gold
  ["#8B5CF6", "#4ECDC4"], // violet -> teal
  ["#FF9770"], // single seed, auto-drifted hue
];

function PoolineSwatch(theme: ReturnType<typeof generatePolinePalette>) {
  const slots: Array<[string, string]> = [
    ["base", theme.base],
    ["secondary", theme.secondary],
    ["accent", theme.accent],
    ["text", theme.text],
    ["border", theme.border],
  ];
  return h("div", {
    class: "rounded-xl border-4 overflow-hidden",
    style: `border-color: ${theme.border}`,
  }, [
    h("div", { class: "flex" }, slots.map(([label, color]) =>
      h("div", {
        class: "flex-1 h-16 flex items-end justify-center pb-1",
        style: `background: ${color}`,
        title: `${label}: ${color}`,
      }, h("span", {
        class: "text-[10px] font-mono px-1 rounded bg-black/40 text-white",
      }, label))
    )),
    h("div", {
      class: "px-3 py-2 font-mono text-xs",
      style: `background: ${theme.secondary}; color: ${theme.text}`,
    }, theme.vibe),
  ]);
}

function DemoPage() {
  return h("html", { lang: "en" }, [
    h("head", {}, [
      h("meta", { charset: "UTF-8" }),
      h("meta", { name: "viewport", content: "width=device-width, initial-scale=1.0" }),
      h("title", {}, "Juicy Themes Demo"),
      h("script", { src: "https://cdn.tailwindcss.com" }),
      h("script", { src: "https://unpkg.com/preact@10.22.0/dist/preact.min.js" }),
      h("style", {}, `
        body { transition: background 0.3s ease; }
        :root {
          --color-base: #FDFCF8;
          --color-secondary: #FFE8CC;
          --color-accent: #FF6B9D;
          --color-text: #2C2825;
          --color-border: #2C2825;
        }
      `),
    ]),
    h("body", {}, [
      // Grain effect
      h("div", {
        id: "grain-layer",
        style: {
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 9999,
          opacity: 0.08,
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='9' numOctaves='4' seed='5'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          mixBlendMode: "overlay",
        },
      }),
      // Scanlines
      h("div", {
        id: "scan-layer",
        style: {
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 10000,
          opacity: 0.03,
          background: `repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2) 3px, transparent 3px, transparent 6px)`,
        },
      }),
      // Main content
      h("div", {
        class: "min-h-screen",
        style: "background: var(--color-base)",
      }, [
        h("nav", {
          class: "flex justify-between items-center p-6 border-b-4",
          style: "border-color: var(--color-border)",
        }, [
          h("h1", {
            class: "text-2xl font-bold font-mono",
            style: "color: var(--color-text)",
          }, "🎨 Juicy Themes Demo"),
          h("div", { id: "theme-widget" }, h(JuicyThemes, {})),
        ]),
        h("main", { class: "container mx-auto p-8" }, [
          h("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-6" }, [
            // Card 1
            h("div", {
              class: "p-6 rounded-xl border-4",
              style: "background: var(--color-secondary); border-color: var(--color-border)",
            }, [
              h("h2", {
                class: "text-xl font-bold mb-4",
                style: "color: var(--color-text)",
              }, "Drop-in Widget"),
              h("p", { style: "color: var(--color-text)" },
                "Just import and add <JuicyThemes /> to your app. It handles everything - themes, persistence, vintage effects."
              ),
            ]),
            // Card 2
            h("div", {
              class: "p-6 rounded-xl border-4",
              style: "background: var(--color-secondary); border-color: var(--color-border)",
            }, [
              h("h2", {
                class: "text-xl font-bold mb-4",
                style: "color: var(--color-text)",
              }, "Features"),
              h("ul", {
                class: "space-y-2",
                style: "color: var(--color-text)",
              }, [
                h("li", {}, "✨ Two perfect presets"),
                h("li", {}, "🎲 Smart random generation"),
                h("li", {}, "📺 Vintage grain & scanlines"),
                h("li", {}, "💾 localStorage persistence"),
              ]),
            ]),
          ]),
          // Poline palette generator showcase
          h("div", {
            class: "mt-6 p-6 rounded-xl border-4",
            style:
              "background: var(--color-secondary); border-color: var(--color-border)",
          }, [
            h("h2", {
              class: "text-xl font-bold mb-1",
              style: "color: var(--color-text)",
            }, "🌈 Poline-Generated Palettes"),
            h("p", {
              class: "text-sm mb-4",
              style: "color: var(--color-text)",
            }, "Seeded from 1-2 anchor colors, curved through HSL space via poline. Server-rendered — no JS shipped."),
            h("div", { class: "grid grid-cols-1 md:grid-cols-3 gap-4" },
              POLINE_SEEDS.map(([seed, seedTwo]) =>
                PoolineSwatch(
                  generatePolinePalette(seed, {
                    seedTwo,
                    name: seedTwo ? `${seed} + ${seedTwo}` : seed,
                    vibe: `seed ${seed}${seedTwo ? ` → ${seedTwo}` : ""}`,
                  }),
                )
              )),
          ]),
        ]),
      ]),
    ]),
  ]);
}

const handler = (req: Request): Response => {
  const url = new URL(req.url);

  // Serve the demo page at root
  if (url.pathname === "/" || url.pathname === "/demo") {
    const html = render(DemoPage());
    return new Response("<!DOCTYPE html>" + html, {
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }

  // Serve static files (for imports)
  return serveDir(req, {
    fsRoot: ".",
    showDirListing: false,
  });
};

console.log(`🎨 Juicy Themes Demo Server`);
console.log(`🌐 Open: http://localhost:${PORT}/`);
console.log(`\nPress Ctrl+C to stop\n`);

await serve(handler, { port: PORT });
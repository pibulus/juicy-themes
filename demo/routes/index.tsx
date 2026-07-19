import ThemeWidget from "../islands/ThemeWidget.tsx";

export default function Home() {
  return (
    <>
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

      <div class="min-h-screen" style="background: var(--color-base, #FDFCF8)">
        {/* Hero Section */}
        <div class="border-b-4" style="border-color: var(--color-border, #2C2825)">
          <div class="container mx-auto px-8 py-12">
            <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <h1 class="text-5xl md:text-6xl font-black font-mono mb-3 leading-tight" style="color: var(--color-text, #2C2825)">
                  🎨 Juicy Themes
                </h1>
                <p class="text-xl font-mono opacity-80" style="color: var(--color-text, #2C2825)">
                  Drop-in theme system for Fresh apps
                </p>
              </div>
              <ThemeWidget />
            </div>
          </div>
        </div>

        <main class="container mx-auto px-8 py-12">
          {/* Feature Grid */}
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {/* Drop-in Widget */}
            <div
              class="p-8 rounded-xl border-4 hover:scale-[1.02] transition-transform"
              style="background: var(--color-secondary, #FFE8CC); border-color: var(--color-border, #2C2825); box-shadow: 6px 6px 0 rgba(0,0,0,0.1)"
            >
              <h2 class="text-2xl font-black font-mono mb-4 uppercase" style="color: var(--color-text, #2C2825)">
                Drop-in Widget
              </h2>
              <p class="text-base leading-relaxed mb-6" style="color: var(--color-text, #2C2825)">
                Just import and add <code class="px-2 py-1 rounded font-mono text-sm" style="background: var(--color-base, #FDFCF8)">{"<JuicyThemes />"}</code> to your Fresh app.
                It handles everything - themes, persistence, vintage effects.
              </p>
              <button
                type="button"
                class="px-6 py-3 rounded-lg font-bold font-mono uppercase text-sm transition-transform hover:scale-105 active:scale-95"
                style="background: var(--color-accent, #FF6B9D); color: var(--color-base, #FDFCF8); border: 3px solid var(--color-border, #2C2825); box-shadow: 4px 4px 0 var(--color-border, #2C2825)"
              >
                Example Button
              </button>
            </div>

            {/* Smart Features */}
            <div
              class="p-8 rounded-xl border-4 hover:scale-[1.02] transition-transform"
              style="background: var(--color-secondary, #FFE8CC); border-color: var(--color-border, #2C2825); box-shadow: 6px 6px 0 rgba(0,0,0,0.1)"
            >
              <h2 class="text-2xl font-black font-mono mb-4 uppercase" style="color: var(--color-text, #2C2825)">
                Smart Features
              </h2>
              <ul class="space-y-3">
                {[
                  { icon: "✨", text: "Two perfect presets" },
                  { icon: "🎲", text: "Smart random generation" },
                  { icon: "📺", text: "Vintage grain & scanlines" },
                  { icon: "💾", text: "localStorage persistence" },
                  { icon: "🎨", text: "CSS variables for everything" },
                ].map((item) => (
                  <li class="flex items-center gap-3 font-mono" style="color: var(--color-text, #2C2825)">
                    <span class="text-xl">{item.icon}</span>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Try It Out - Full Width */}
          <div
            class="p-8 rounded-xl border-4 mb-12"
            style="background: var(--color-secondary, #FFE8CC); border-color: var(--color-border, #2C2825); box-shadow: 6px 6px 0 rgba(0,0,0,0.1)"
          >
            <h2 class="text-2xl font-black font-mono mb-4 uppercase" style="color: var(--color-text, #2C2825)">
              Try It Out
            </h2>
            <p class="text-base leading-relaxed mb-6" style="color: var(--color-text, #2C2825)">
              Click the theme button in the top right to switch between themes.
              Adjust the vintage sliders to control grain and scanline intensity.
              Hit the random button to generate harmonically balanced color schemes.
            </p>
            <div class="flex gap-4 flex-wrap">
              {[
                { label: "Accent Color", bgVar: "--color-accent", textVar: "--color-base" },
                { label: "Text Color", bgVar: "--color-text", textVar: "--color-base" },
                { label: "Base Color", bgVar: "--color-base", textVar: "--color-text", border: true },
              ].map((btn) => (
                <button
                  type="button"
                  class="px-6 py-3 rounded-lg font-bold font-mono text-sm transition-transform hover:scale-105"
                  style={`background: var(${btn.bgVar}); color: var(${btn.textVar}); ${btn.border ? `border: 3px solid var(--color-border)` : ""}`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          {/* UI Element Showcase */}
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {/* Forms & Inputs */}
            <div
              class="p-8 rounded-xl border-4"
              style="background: var(--color-secondary, #FFE8CC); border-color: var(--color-border, #2C2825); box-shadow: 6px 6px 0 rgba(0,0,0,0.1)"
            >
              <h3 class="text-xl font-black font-mono mb-4 uppercase" style="color: var(--color-text, #2C2825)">
                Form Elements
              </h3>
              <div class="space-y-4">
                <input
                  type="text"
                  placeholder="Text input"
                  class="w-full px-4 py-2 rounded-lg font-mono border-3"
                  style="border: 3px solid var(--color-border); color: var(--color-text); background: var(--color-base)"
                />
                <div class="flex items-center gap-3">
                  <input type="checkbox" id="check1" class="w-5 h-5" />
                  <label for="check1" class="font-mono" style="color: var(--color-text)">Checkbox option</label>
                </div>
                <div class="flex items-center gap-3">
                  <input type="radio" id="radio1" name="demo" class="w-5 h-5" />
                  <label for="radio1" class="font-mono" style="color: var(--color-text)">Radio button</label>
                </div>
              </div>
            </div>

            {/* Badges & Pills */}
            <div
              class="p-8 rounded-xl border-4"
              style="background: var(--color-secondary, #FFE8CC); border-color: var(--color-border, #2C2825); box-shadow: 6px 6px 0 rgba(0,0,0,0.1)"
            >
              <h3 class="text-xl font-black font-mono mb-4 uppercase" style="color: var(--color-text, #2C2825)">
                Badges & Pills
              </h3>
              <div class="flex flex-wrap gap-3">
                <span class="px-4 py-2 rounded-full font-mono text-sm font-bold" style="background: var(--color-accent); color: var(--color-base)">
                  New
                </span>
                <span class="px-4 py-2 rounded-full font-mono text-sm border-2" style="border-color: var(--color-border); color: var(--color-text); background: var(--color-base)">
                  Featured
                </span>
                <span class="px-4 py-2 rounded-lg font-mono text-sm font-bold border-2" style="background: var(--color-text); color: var(--color-base); border-color: var(--color-border)">
                  Hot
                </span>
              </div>
            </div>
          </div>

          {/* Code Example */}
          <div
            class="p-8 rounded-xl border-4 mb-12"
            style="background: var(--color-secondary, #FFE8CC); border-color: var(--color-border, #2C2825); box-shadow: 6px 6px 0 rgba(0,0,0,0.1)"
          >
            <h2 class="text-2xl font-black font-mono mb-4 uppercase" style="color: var(--color-text, #2C2825)">
              Quick Start
            </h2>
            <pre class="p-6 rounded-lg overflow-x-auto font-mono text-sm leading-relaxed" style="background: var(--color-base, #FDFCF8); color: var(--color-text, #2C2825)">
{`// islands/ThemeWidget.tsx
import { JuicyThemes } from "juicy-themes";

export default function ThemeWidget() {
  return <JuicyThemes />;
}`}
            </pre>
          </div>

          {/* Alerts & Messages */}
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: "Success", icon: "✓" },
              { label: "Warning", icon: "⚠" },
              { label: "Info", icon: "ℹ" },
            ].map((alert) => (
              <div
                class="p-6 rounded-xl border-4"
                style="background: var(--color-secondary); border-color: var(--color-border); box-shadow: 4px 4px 0 rgba(0,0,0,0.1)"
              >
                <div class="flex items-center gap-3">
                  <span class="text-2xl">{alert.icon}</span>
                  <div>
                    <h4 class="font-black font-mono uppercase text-sm mb-1" style="color: var(--color-text)">
                      {alert.label}
                    </h4>
                    <p class="text-sm font-mono opacity-80" style="color: var(--color-text)">
                      Message goes here
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>

        {/* Footer */}
        <footer class="border-t-4 mt-12 py-8" style="border-color: var(--color-border, #2C2825)">
          <div class="container mx-auto px-8 text-center">
            <p class="font-mono opacity-60" style="color: var(--color-text, #2C2825)">
              Built with 🎨 for the Deno/Fresh ecosystem
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
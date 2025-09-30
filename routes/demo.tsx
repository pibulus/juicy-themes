import { Head } from "$fresh/runtime.ts";
import ThemeDemo from "../islands/ThemeDemo.tsx";

export default function ThemeDemoPage() {
  return (
    <>
      <Head>
        <title>Juicy Themes • Demo</title>
      </Head>
      <div class="min-h-screen" style="background: var(--color-base)">
        <ThemeDemo />
      </div>
    </>
  );
}
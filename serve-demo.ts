#!/usr/bin/env -S deno run -A

import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { serveDir } from "https://deno.land/std@0.224.0/http/file_server.ts";

const PORT = 8003;

console.log(`🎨 Juicy Themes Demo Server`);
console.log(`📂 Serving from: ${Deno.cwd()}`);
console.log(`🌐 Open: http://localhost:${PORT}/demo.html`);
console.log(`\nPress Ctrl+C to stop\n`);

await serve((req) => {
  return serveDir(req, {
    fsRoot: ".",
    showDirListing: true,
    showIndex: true,
  });
}, { port: PORT });
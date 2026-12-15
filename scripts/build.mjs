import { build } from "esbuild";
import { copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";

const OUT = "dist";

await rm(OUT, { recursive: true, force: true });
await mkdir(`${OUT}/assets`, { recursive: true });

const result = await build({
  entryPoints: ["src/main.tsx"],
  bundle: true,
  format: "esm",
  target: ["es2020"],
  jsx: "automatic",
  minify: true,
  sourcemap: false,
  outdir: `${OUT}/assets`,
  entryNames: "app-[hash]",
  assetNames: "[name]",
  define: { "process.env.NODE_ENV": '"production"' },
  loader: { ".css": "css" },
  metafile: true,
  logLevel: "info",
});

const html = await readFile("index.html", "utf8");
const outputs = Object.keys(result.metafile.outputs);
const js = outputs.find((file) => file.endsWith(".js"));
const css = outputs.find((file) => file.endsWith(".css"));
if (!js || !css) throw new Error("Missing JavaScript or CSS build output");
// Older cached HTML still requests these names from the first deployment.
// Keep them available alongside versioned assets during subsequent releases.
await copyFile(js, `${OUT}/assets/app.js`);
await copyFile(css, `${OUT}/assets/app.css`);
const out = html
  .replace(
    '<script type="module" src="/src/main.tsx"></script>',
    `<script type="module" src="./${js.slice(OUT.length + 1)}"></script>`,
  )
  .replace("</head>", `  <link rel="stylesheet" href="./${css.slice(OUT.length + 1)}" />\n  </head>`);

if (out === html) throw new Error("index.html template did not change; check the placeholders");
await writeFile(`${OUT}/index.html`, out, "utf8");

const bytes = Object.entries(result.metafile.outputs)
  .map(([f, m]) => `${f} ${(m.bytes / 1024).toFixed(1)} kB`)
  .join("\n");
console.log(bytes);



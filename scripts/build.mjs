import { build } from "esbuild";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";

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
  entryNames: "app",
  assetNames: "[name]",
  define: { "process.env.NODE_ENV": '"production"' },
  loader: { ".css": "css" },
  metafile: true,
  logLevel: "info",
});

const html = await readFile("index.html", "utf8");
const out = html
  .replace(
    '<script type="module" src="/src/main.tsx"></script>',
    '<script type="module" src="./assets/app.js"></script>',
  )
  .replace("</head>", '  <link rel="stylesheet" href="./assets/app.css" />\n  </head>');

if (out === html) throw new Error("index.html template did not change; check the placeholders");
await writeFile(`${OUT}/index.html`, out, "utf8");

const bytes = Object.entries(result.metafile.outputs)
  .map(([f, m]) => `${f} ${(m.bytes / 1024).toFixed(1)} kB`)
  .join("\n");
console.log(bytes);

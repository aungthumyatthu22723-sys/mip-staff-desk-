import { readFile, writeFile } from "node:fs/promises";

const packagePath = process.argv[2] || "app/package.json";
const raw = await readFile(packagePath, "utf8");
const manifest = JSON.parse(raw);

const viteRange = manifest.devDependencies?.vite ?? manifest.dependencies?.vite ?? "";
const viteMajor = Number(String(viteRange).match(/\d+/)?.[0] ?? 0);
const esbuildRange = manifest.devDependencies?.esbuild ?? manifest.dependencies?.esbuild ?? "";

if (viteMajor >= 8 && !/^\^?0\.(27|28)\./.test(String(esbuildRange))) {
  manifest.devDependencies ??= {};
  manifest.devDependencies.esbuild = "^0.28.2";
  await writeFile(packagePath, `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(`Adjusted esbuild to ^0.28.2 for Vite ${viteRange} peer compatibility.`);
} else {
  console.log("Build dependency versions already satisfy the compatibility check.");
}

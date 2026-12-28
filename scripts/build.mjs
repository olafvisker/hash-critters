// Build ESM / CJS / IIFE (browser global `HashCritters`) bundles from src/.
// Usage: npm run build   (requires esbuild as a devDependency)
import * as esbuild from "esbuild";
import { cpSync, mkdirSync } from "node:fs";

mkdirSync("dist", { recursive: true });

const common = { bundle: true, target: ["es2019"], logLevel: "info" };

await esbuild.build({ ...common, entryPoints: ["src/index.js"], outfile: "dist/hash-critters.js", format: "esm" });
await esbuild.build({ ...common, entryPoints: ["src/index.js"], outfile: "dist/hash-critters.cjs", format: "cjs" });
await esbuild.build({ ...common, entryPoints: ["src/index.js"], outfile: "dist/hash-critters.min.js", format: "iife", globalName: "HashCritters", minify: true });

cpSync("src/index.d.ts", "dist/hash-critters.d.ts");
// Keep demo/dist in sync so `npm run demo` works straight after a build
// (the Pages workflow copies it again, but this covers local dev).
mkdirSync("demo/dist", { recursive: true });
for (const f of ["hash-critters.js", "hash-critters.cjs", "hash-critters.min.js", "hash-critters.d.ts"]) {
  cpSync(`dist/${f}`, `demo/dist/${f}`);
}
console.log("built dist/ (and demo/dist/)");

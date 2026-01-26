// build.js
import esbuild from "esbuild"

await esbuild.build({
    entryPoints: ["src/bin/index.ts"],
    bundle: true,
    format: "esm",
    outfile: "dist/worker.js",
    platform: "browser",
    target: "es2022",
    minify: true,
    sourcemap: false
})

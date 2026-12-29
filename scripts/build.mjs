import { cp, mkdir, rm } from "node:fs/promises";

await rm("dist", { recursive: true, force: true });
await mkdir("dist", { recursive: true });
await cp("index.html", "dist/index.html");
await cp("public", "dist", { recursive: true });
// Brand collections live outside public/, so explicitly include them in the Pages artifact.
await cp("brands", "dist/brands", { recursive: true });
console.log("Static site built in dist/ with all brand collections.");

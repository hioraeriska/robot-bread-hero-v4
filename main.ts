// Tiny Baker Giant Loaf: emit the bundled 1024x1024 scene as entry.png.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outDir, "entry.png");
mkdirSync(outDir, { recursive: true });
copyFileSync(join(scriptDir, "scene.jpg"), entryPath);
console.log(`entry written: ${entryPath}`);

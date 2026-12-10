// Copia las fotos recortadas (PNG/WebP) de src/assets/photos_fiorella a public/
// para que Next.js pueda servirlas. Se ejecuta automáticamente antes de
// `npm run dev` y `npm run build` (scripts predev / prebuild).
import { copyFileSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import path from "node:path";

const SOURCE_DIR = path.join(process.cwd(), "src", "assets", "photos_fiorella");
const TARGET_DIR = path.join(process.cwd(), "public", "photos_fiorella");
const ALLOWED = /\.(png|webp|avif)$/i;

if (!existsSync(SOURCE_DIR)) {
  console.log("[sync-assets] No existe src/assets/photos_fiorella, se omite.");
  process.exit(0);
}

mkdirSync(TARGET_DIR, { recursive: true });

let copied = 0;
for (const file of readdirSync(SOURCE_DIR)) {
  if (!ALLOWED.test(file)) continue;
  copyFileSync(path.join(SOURCE_DIR, file), path.join(TARGET_DIR, file));
  copied += 1;
}

console.log(`[sync-assets] ${copied} archivo(s) sincronizado(s) en public/photos_fiorella.`);

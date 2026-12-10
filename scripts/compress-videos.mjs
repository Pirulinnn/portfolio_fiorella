// Comprime los videos .MOV/.mp4 de src/assets/video_fiorella/ a .mp4 (H.264 + AAC + faststart)
// optimizados para web en public/video_fiorella/.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import ffmpegPath from "ffmpeg-static";

const SOURCE_DIR = path.join(process.cwd(), "src", "assets", "video_fiorella");
const TARGET_DIR = path.join(process.cwd(), "public", "video_fiorella");
const ALLOWED = /\.(mov|mp4|m4v|webm)$/i;

if (!ffmpegPath) {
  console.error("[compress-videos] No se encontró el binario de ffmpeg-static.");
  process.exit(1);
}

if (!existsSync(SOURCE_DIR)) {
  console.log("[compress-videos] No existe src/assets/video_fiorella, se omite.");
  process.exit(0);
}

mkdirSync(TARGET_DIR, { recursive: true });

const files = readdirSync(SOURCE_DIR)
  .filter((file) => ALLOWED.test(file))
  .sort();

for (const file of files) {
  const inputPath = path.join(SOURCE_DIR, file);
  const baseName = path.parse(file).name;
  const outputPath = path.join(TARGET_DIR, `${baseName}.mp4`);

  const srcSizeMB = (statSync(inputPath).size / (1024 * 1024)).toFixed(1);

  if (existsSync(outputPath) && statSync(outputPath).size > 100_000) {
    const outSizeMB = (statSync(outputPath).size / (1024 * 1024)).toFixed(1);
    console.log(
      `[compress-videos] Omitiendo ${baseName}.mp4 (ya existe: ${outSizeMB} MB).`
    );
    continue;
  }

  console.log(
    `[compress-videos] Comprimiendo ${file} (${srcSizeMB} MB) -> public/video_fiorella/${baseName}.mp4 ...`
  );

  const result = spawnSync(
    ffmpegPath,
    [
      "-y",
      "-i",
      inputPath,
      "-vf",
      "scale='min(1080,iw)':-2",
      "-c:v",
      "libx264",
      "-preset",
      "medium",
      "-crf",
      "25",
      "-pix_fmt",
      "yuv420p",
      "-c:a",
      "aac",
      "-b:a",
      "128k",
      "-movflags",
      "+faststart",
      outputPath,
    ],
    { stdio: "inherit" }
  );

  if (result.status !== 0) {
    console.error(`[compress-videos] Error al comprimir ${file}`);
    process.exit(result.status ?? 1);
  }

  const outSizeMB = (statSync(outputPath).size / (1024 * 1024)).toFixed(1);
  console.log(
    `[compress-videos] OK ${baseName}.mp4: ${srcSizeMB} MB -> ${outSizeMB} MB`
  );
}

console.log("[compress-videos] Proceso finalizado.");

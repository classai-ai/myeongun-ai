import { execFileSync } from "child_process";
import ffmpeg from "ffmpeg-static";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const sourceDir = path.join(root, "..", "source");
const outDir = path.join(root, "public", "videos");

const jobs = [
  { input: path.join(sourceDir, "hero.mp4"), output: path.join(outDir, "hero-reverse.mp4") },
  { input: path.join(sourceDir, "main_bg.mp4"), output: path.join(outDir, "main-bg-reverse.mp4") },
];

// 하단_bg.mp4 — glob by pattern
import fs from "fs";
const bottomSrc = fs.readdirSync(sourceDir).find((f) => f.endsWith("_bg.mp4") && f !== "main_bg.mp4");
if (bottomSrc) {
  jobs.push({
    input: path.join(sourceDir, bottomSrc),
    output: path.join(outDir, "bottom-bg-reverse.mp4"),
  });
}

if (!ffmpeg) {
  console.error("ffmpeg binary not found");
  process.exit(1);
}

for (const { input, output } of jobs) {
  console.log(`Reversing: ${path.basename(input)} -> ${path.basename(output)}`);
  execFileSync(
    ffmpeg,
    ["-i", input, "-vf", "reverse", "-an", "-y", output],
    { stdio: "inherit" }
  );
}

console.log("Done.");

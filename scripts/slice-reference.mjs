import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

export const MANIFEST = {
  desktop: {
    baseWidth: 1440,
    sources: [
      path.join(ROOT, "reference", "desktop-2x.png"),
      path.resolve(ROOT, "..", "resources", "references", "Homepage", "Homepage Desktop.png"),
    ],
    sections: [
      { idx: "01", name: "hero", top: 16, height: 900 },
      { idx: "02", name: "partners", top: 996, height: 116 },
      { idx: "03", name: "values", top: 1192, height: 633 },
      { idx: "04", name: "program", top: 1905, height: 746 },
      { idx: "05", name: "facilities", top: 2731, height: 546 },
      { idx: "06", name: "schedule", top: 3357, height: 828 },
      { idx: "07", name: "events", top: 4265, height: 572 },
      { idx: "08", name: "cta", top: 4917, height: 800 },
      { idx: "09", name: "membership", top: 5797, height: 729 },
      { idx: "10", name: "testimonials", top: 6606, height: 590 },
      { idx: "11", name: "blog", top: 7276, height: 794 },
      { idx: "12", name: "faq", top: 8150, height: 644 },
      { idx: "13", name: "footer", top: 8874, height: 769.4 },
    ],
  },
  mobile: {
    baseWidth: 390,
    sources: [
      path.join(ROOT, "reference", "mobile-2x.png"),
      path.resolve(ROOT, "..", "resources", "references", "Homepage", "Homepage Mobile.png"),
    ],
    sections: [
      { idx: "01", name: "hero", top: 8, height: 700 },
      { idx: "02", name: "partners", top: 756, height: 73 },
      { idx: "03", name: "values", top: 877, height: 1152 },
      { idx: "04", name: "program", top: 2077, height: 810 },
      { idx: "05", name: "facilities", top: 2935, height: 680 },
      { idx: "06", name: "schedule", top: 3663, height: 911 },
      { idx: "07", name: "events", top: 4622, height: 947 },
      { idx: "08", name: "cta", top: 5617, height: 548 },
      { idx: "09", name: "membership", top: 6213, height: 1421 },
      { idx: "10", name: "testimonials", top: 7682, height: 739 },
      { idx: "11", name: "blog", top: 8469, height: 647 },
      { idx: "12", name: "faq", top: 9164, height: 899 },
      { idx: "13", name: "footer", top: 10111, height: 717.9 },
    ],
  },
};

function resolveSource(candidates) {
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate;
  }
  throw new Error(`Reference PNG not found. Checked:\n- ${candidates.join("\n- ")}`);
}

async function sliceViewport(viewport) {
  const cfg = MANIFEST[viewport];
  const srcPath = resolveSource(cfg.sources);
  const outDir = path.join(ROOT, "reference", viewport);
  fs.mkdirSync(outDir, { recursive: true });

  const meta = await sharp(srcPath, { limitInputPixels: false }).metadata();
  const scaleX = meta.width / cfg.baseWidth;
  // Figma caps export height at 32768px; compute exact Y scale from full frame height when capped,
  // otherwise identical to scaleX.
  const fullRefHeight = viewport === "desktop" ? 9660 : 10837;
  const expectedHeightAtScaleX = fullRefHeight * scaleX;
  const scaleY =
    meta.height === 32768 && Math.abs(expectedHeightAtScaleX - 32768) < 60
      ? meta.height / fullRefHeight
      : scaleX;

  const targetWidth = cfg.baseWidth * 2;
  console.log(
    `[${viewport}] source=${path.basename(srcPath)} (${meta.width}x${meta.height}) scaleX=${scaleX.toFixed(4)} scaleY=${scaleY.toFixed(4)} -> 2x width=${targetWidth}`,
  );

  let count = 0;
  for (const sec of cfg.sections) {
    const rawTop = Math.round(sec.top * scaleY);
    const rawHeight = Math.min(Math.round(sec.height * scaleY), meta.height - rawTop);
    const targetHeight = Math.round(sec.height * 2);
    const outFile = path.join(outDir, `${sec.idx}-${sec.name}.png`);

    await sharp(srcPath, { limitInputPixels: false })
      .extract({ left: 0, top: rawTop, width: meta.width, height: rawHeight })
      .resize(targetWidth, targetHeight, { fit: "fill", kernel: "lanczos3" })
      .png()
      .toFile(outFile);

    const outMeta = await sharp(outFile).metadata();
    console.log(
      `  ${sec.idx}-${sec.name}.png -> ${outMeta.width}x${outMeta.height} (1x: ${cfg.baseWidth}x${sec.height})`,
    );
    count += 1;
  }
  return count;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  let total = 0;
  for (const vp of ["desktop", "mobile"]) {
    total += await sliceViewport(vp);
  }
  console.log(`Done: sliced ${total} reference crops.`);
}

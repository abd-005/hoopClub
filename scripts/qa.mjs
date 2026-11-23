import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pixelmatch from "pixelmatch";
import { chromium } from "playwright";
import { PNG } from "pngjs";
import sharp from "sharp";
import { MANIFEST } from "./slice-reference.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function parseArgs(argv) {
  const args = argv.slice(2);
  const positional = [];
  const masks = [];
  let url = "http://localhost:3001";
  let checkOverflow = false;

  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--mask" && args[i + 1]) {
      const parts = args[++i].split(",").map(Number);
      if (parts.length !== 4 || parts.some((n) => Number.isNaN(n))) {
        throw new Error(`Invalid --mask value: ${args[i]} (expected x,y,w,h)`);
      }
      masks.push({ x: parts[0], y: parts[1], w: parts[2], h: parts[3] });
    } else if (a === "--url" && args[i + 1]) {
      url = args[++i];
    } else if (a === "--check-overflow") {
      checkOverflow = true;
    } else if (!a.startsWith("-")) {
      positional.push(a);
    }
  }

  return { section: positional[0], viewport: positional[1], masks, url, checkOverflow };
}

function computeLargestDiffRegions(diffData, width, height, dpr) {
  const tileSize = 40 * dpr;
  const cols = Math.ceil(width / tileSize);
  const rows = Math.ceil(height / tileSize);
  const tiles = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x0 = c * tileSize;
      const y0 = r * tileSize;
      const x1 = Math.min(x0 + tileSize, width);
      const y1 = Math.min(y0 + tileSize, height);
      let diffPixels = 0;
      const total = (x1 - x0) * (y1 - y0);

      for (let y = y0; y < y1; y++) {
        for (let x = x0; x < x1; x++) {
          const idx = (y * width + x) * 4;
          // pixelmatch marks diff pixels in red/magenta (R > 200, G < 100)
          if (diffData[idx] > 200 && diffData[idx + 1] < 100) {
            diffPixels++;
          }
        }
      }

      if (diffPixels > 0) {
        tiles.push({
          x: Math.round(x0 / dpr),
          y: Math.round(y0 / dpr),
          w: Math.round((x1 - x0) / dpr),
          h: Math.round((y1 - y0) / dpr),
          diffPixels,
          diffPct: Number(((diffPixels / total) * 100).toFixed(1)),
        });
      }
    }
  }

  tiles.sort((a, b) => b.diffPixels - a.diffPixels);
  return tiles.slice(0, 5);
}

async function runOverflowSweep(browser, url) {
  const widths = [360, 390, 768, 1024, 1280, 1440];
  const results = [];
  for (const width of widths) {
    const context = await browser.newContext({
      viewport: { width, height: 900 },
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto(url, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const overflowPx = await page.evaluate(() => {
      return Math.max(0, document.documentElement.scrollWidth - window.innerWidth);
    });
    results.push({ width, overflowPx });
    await context.close();
  }
  const summary = results.map((r) => `${r.width}:${r.overflowPx}px`).join(" ");
  console.log(`[overflow-sweep] ${summary}`);
  return results;
}

async function main() {
  const { section, viewport, masks, url, checkOverflow } = parseArgs(process.argv);

  const browser = await chromium.launch({ channel: "msedge", headless: true });

  try {
    if (checkOverflow && !section) {
      await runOverflowSweep(browser, url);
      return;
    }

    if (!section || !viewport || !MANIFEST[viewport]) {
      console.error(
        "Usage: node scripts/qa.mjs <section> <desktop|mobile> [--mask x,y,w,h] [--url http://localhost:3001] [--check-overflow]",
      );
      process.exit(1);
    }

    const vpCfg = MANIFEST[viewport];
    const secEntry = vpCfg.sections.find((s) => s.name === section);
    if (!secEntry) {
      throw new Error(
        `Unknown section "${section}". Valid: ${vpCfg.sections.map((s) => s.name).join(", ")}`,
      );
    }

    const refPath = path.join(ROOT, "reference", viewport, `${secEntry.idx}-${secEntry.name}.png`);
    if (!fs.existsSync(refPath)) {
      throw new Error(`Reference crop missing: ${refPath}. Run scripts/slice-reference.mjs first.`);
    }

    const dpr = 2;
    const vpWidth = vpCfg.baseWidth;
    const vpHeight = viewport === "desktop" ? 900 : 844;

    const context = await browser.newContext({
      viewport: { width: vpWidth, height: vpHeight },
      deviceScaleFactor: dpr,
      reducedMotion: "reduce",
    });
    const page = await context.newPage();

    await page.goto(url, { waitUntil: "networkidle" });

    // Hide Next.js dev indicator / overlays
    await page.addStyleTag({
      content: `
        nextjs-portal,
        [data-nextjs-toast],
        [data-nextjs-dialog-overlay],
        #__next-build-watcher,
        #next-route-announcer {
          display: none !important;
          visibility: hidden !important;
          opacity: 0 !important;
          pointer-events: none !important;
        }
      `,
    });

    await page.evaluate(() => document.fonts.ready);

    // Scroll through the page once to trigger lazy loading, then return to top
    await page.evaluate(async () => {
      const step = Math.max(400, window.innerHeight * 0.8);
      const maxScroll = document.documentElement.scrollHeight;
      for (let y = 0; y <= maxScroll; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 80));
      }
      window.scrollTo(0, maxScroll);
      await new Promise((r) => setTimeout(r, 120));
      window.scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 150));

      const imgs = Array.from(document.querySelectorAll("img"));
      await Promise.all(
        imgs.map((img) => {
          const rect = img.getBoundingClientRect();
          const style = window.getComputedStyle(img);
          if (style.display === "none" || (rect.width === 0 && rect.height === 0)) {
            return Promise.resolve();
          }
          if (img.complete && img.naturalWidth > 0) {
            return img.decode ? img.decode().catch(() => {}) : Promise.resolve();
          }
          return new Promise((resolve) => {
            const done = () => resolve();
            img.addEventListener("load", done, { once: true });
            img.addEventListener("error", done, { once: true });
            setTimeout(done, 4000);
          });
        }),
      );
      await document.fonts.ready;
    });

    await page.waitForTimeout(200);

    const metrics = await page.evaluate((secName) => {
      const el = document.querySelector(`[data-section="${secName}"]`);
      if (!el) return null;
      const rect = el.getBoundingClientRect();
      return {
        top: rect.top + window.scrollY,
        height: rect.height,
        width: rect.width,
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        docHeight: document.documentElement.scrollHeight,
      };
    }, section);

    if (!metrics) {
      throw new Error(`Element [data-section="${section}"] not found on ${url}`);
    }

    const overflowPx = Math.max(0, metrics.scrollWidth - metrics.innerWidth);
    const cropTop = Math.max(0, Math.round(metrics.top * dpr));
    const cropWidth = vpWidth * dpr;
    const desiredHeight = Math.max(1, Math.round(metrics.height * dpr));

    const outDir = path.join(ROOT, "qa-output", `${section}-${viewport}`);
    fs.mkdirSync(outDir, { recursive: true });

    const actualPath = path.join(outDir, "actual.png");
    const outRefPath = path.join(outDir, "reference.png");
    const diffPath = path.join(outDir, "diff.png");
    const sideBySidePath = path.join(outDir, "side-by-side.png");
    const reportPath = path.join(outDir, "report.json");

    let cropHeight = desiredHeight;

    if (cropTop + desiredHeight <= 15000) {
      const fullShot = await page.screenshot({ fullPage: true, type: "png" });
      const fullMeta = await sharp(fullShot, { limitInputPixels: false }).metadata();
      cropHeight = Math.min(desiredHeight, fullMeta.height - cropTop);
      const safeWidth = Math.min(cropWidth, fullMeta.width);

      await sharp(fullShot, { limitInputPixels: false })
        .extract({ left: 0, top: cropTop, width: safeWidth, height: cropHeight })
        .png()
        .toFile(actualPath);
    } else {
      // Chromium fullPage screenshots wrap/corrupt past 16,384 device px.
      // Capture via scrolled viewport slices and stitch cleanly with sharp.
      await page.addStyleTag({
        content: `header, nav { opacity: 0 !important; pointer-events: none !important; }`,
      });
      const composites = [];
      let capturedCss = 0;
      const secTopCss = metrics.top;
      const secHeightCss = metrics.height;

      while (capturedCss < secHeightCss - 0.5) {
        const targetScrollY = Math.round(secTopCss + capturedCss);
        await page.evaluate((y) => window.scrollTo(0, y), targetScrollY);
        await page.waitForTimeout(80);
        const actualScrollY = await page.evaluate(() => window.scrollY);
        const sliceStartInVp = Math.max(0, secTopCss + capturedCss - actualScrollY);
        const remainingCss = secHeightCss - capturedCss;
        const availableCss = vpHeight - sliceStartInVp;
        const takeCss = Math.min(remainingCss, availableCss);
        if (takeCss <= 0.5) break;

        const vpShot = await page.screenshot({ fullPage: false, type: "png" });
        const vpMeta = await sharp(vpShot).metadata();
        const extTop = Math.min(vpMeta.height - 1, Math.round(sliceStartInVp * dpr));
        const extH = Math.min(vpMeta.height - extTop, Math.max(1, Math.round(takeCss * dpr)));
        const sliceBuf = await sharp(vpShot)
          .extract({ left: 0, top: extTop, width: Math.min(cropWidth, vpMeta.width), height: extH })
          .png()
          .toBuffer();

        composites.push({
          input: sliceBuf,
          left: 0,
          top: Math.round(capturedCss * dpr),
        });
        capturedCss += takeCss;
      }

      await sharp({
        create: {
          width: cropWidth,
          height: cropHeight,
          channels: 4,
          background: { r: 240, g: 245, b: 250, alpha: 1 },
        },
      })
        .composite(composites)
        .png()
        .toFile(actualPath);
    }

    fs.copyFileSync(refPath, outRefPath);

    const refMeta = await sharp(refPath).metadata();
    const cmpWidth = Math.max(cropWidth, refMeta.width);
    const cmpHeight = Math.max(cropHeight, refMeta.height);

    const actualRaw = await sharp(actualPath)
      .extend({
        top: 0,
        left: 0,
        right: cmpWidth - cropWidth,
        bottom: cmpHeight - cropHeight,
        background: { r: 240, g: 245, b: 250, alpha: 1 },
      })
      .ensureAlpha()
      .raw()
      .toBuffer();

    const refRaw = await sharp(refPath)
      .extend({
        top: 0,
        left: 0,
        right: cmpWidth - refMeta.width,
        bottom: cmpHeight - refMeta.height,
        background: { r: 240, g: 245, b: 250, alpha: 1 },
      })
      .ensureAlpha()
      .raw()
      .toBuffer();

    // Apply optional masks (1x CSS px relative to section top-left)
    const maskedPixelMask = new Uint8Array(cmpWidth * cmpHeight);
    let maskedPixels = 0;
    for (const m of masks) {
      const mx0 = Math.max(0, Math.round(m.x * dpr));
      const my0 = Math.max(0, Math.round(m.y * dpr));
      const mx1 = Math.min(cmpWidth, Math.round((m.x + m.w) * dpr));
      const my1 = Math.min(cmpHeight, Math.round((m.y + m.h) * dpr));
      for (let y = my0; y < my1; y++) {
        for (let x = mx0; x < mx1; x++) {
          const p = y * cmpWidth + x;
          if (!maskedPixelMask[p]) {
            maskedPixelMask[p] = 1;
            maskedPixels++;
          }
          const idx = p * 4;
          actualRaw[idx] = refRaw[idx];
          actualRaw[idx + 1] = refRaw[idx + 1];
          actualRaw[idx + 2] = refRaw[idx + 2];
          actualRaw[idx + 3] = refRaw[idx + 3];
        }
      }
    }

    const diffPng = new PNG({ width: cmpWidth, height: cmpHeight });
    const diffCount = pixelmatch(actualRaw, refRaw, diffPng.data, cmpWidth, cmpHeight, {
      threshold: 0.12,
    });

    // Light blue tint on masked regions in diff.png for visual clarity
    if (maskedPixels > 0) {
      for (let p = 0; p < maskedPixelMask.length; p++) {
        if (maskedPixelMask[p]) {
          const idx = p * 4;
          diffPng.data[idx] = 180;
          diffPng.data[idx + 1] = 219;
          diffPng.data[idx + 2] = 249;
          diffPng.data[idx + 3] = 255;
        }
      }
    }

    fs.writeFileSync(diffPath, PNG.sync.write(diffPng));

    const comparablePixels = Math.max(1, cmpWidth * cmpHeight - maskedPixels);
    const mismatchPct = Number(((diffCount / comparablePixels) * 100).toFixed(2));
    const heightActual = Number(metrics.height.toFixed(1));
    const heightRef = secEntry.height;
    const heightDelta = Number((heightActual - heightRef).toFixed(1));
    const largestDiffRegions = computeLargestDiffRegions(diffPng.data, cmpWidth, cmpHeight, dpr);

    // Side-by-side: reference on left, 4px divider, actual on right
    const divider = 4;
    await sharp({
      create: {
        width: refMeta.width + divider + cropWidth,
        height: cmpHeight,
        channels: 4,
        background: { r: 220, g: 225, b: 230, alpha: 1 },
      },
    })
      .composite([
        { input: refPath, left: 0, top: 0 },
        { input: actualPath, left: refMeta.width + divider, top: 0 },
      ])
      .png()
      .toFile(sideBySidePath);

    const report = {
      section,
      viewport,
      heightActual,
      heightRef,
      heightDelta,
      mismatchPct,
      overflowPx,
      masks,
      largestDiffRegions,
    };
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));

    console.log(
      `[${section}/${viewport}] height: actual=${heightActual}px ref=${heightRef}px (delta=${heightDelta >= 0 ? "+" : ""}${heightDelta}px) | mismatch=${mismatchPct}% | overflow=${overflowPx}px`,
    );

    if (checkOverflow) {
      await runOverflowSweep(browser, url);
    }

    await context.close();
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

// Yoko banner and icon, from Yoko's design source (design/ in the Yoko repository, path in YOKO_REPO).
// The banner follows the landing hero: Yoko and the little octopus, "Yoko!" and
// "Your days, in one place." with "in one place." on the blue highlight.
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { sharp, fonts, publicDir, W, H, preview, inkBox } from "../lib.mjs";

const out = `${publicDir}/banners/yoko.webp`;
const font = `${fonts}/Quicksand.ttf`;

const YOKO = process.env.YOKO_REPO;
if (!YOKO)
  throw new Error("Set YOKO_REPO to a local clone of the Yoko repository");
const DESIGN = `${YOKO}/design`;

// Light theme tokens (the first value of each name is the light one).
const tokens = {};
for (const [, name, value] of readFileSync(
  `${DESIGN}/tokens.css`,
  "utf8",
).matchAll(/(--[\w-]+):\s*([^;]+);/g))
  tokens[name] ??= value.trim();
const color = (name) => {
  const value = tokens[name]?.replace(/^var\((--[\w-]+)\)$/, (_, n) =>
    color(n),
  );
  if (!value?.startsWith("#"))
    throw new Error(`No color ${name} in Yoko's tokens.css`);
  return value;
};
const T = {
  surface: color("--bg-surface"),
  text: color("--text-color-default"),
  blue: color("--blue"),
  onColor: color("--text-color-on-color"),
};

// yoko.js is a browser script: it puts YokoCharacter on window and fills the page's [data-yoko] elements.
globalThis.window = globalThis;
globalThis.document = { querySelectorAll: () => [] };
await import(pathToFileURL(`${DESIGN}/yoko.js`).href);

// Icon: Yoko's logo, the little octopus. The root needs a size, or the page title shows it 0px wide.
const logo = readFileSync(`${DESIGN}/logo.svg`, "utf8").trim();
writeFileSync(
  `${publicDir}/icons/yoko.svg`,
  `${logo.replace("<svg ", '<svg width="200" height="200" ')}\n`,
);

// Untrimmed, so pieces with the same size share a baseline; inkBox gives where the ink sits.
async function text(str, weight, size, color) {
  const markup = `<span weight="${weight}" foreground="${color}">${str}</span>`;
  const buf = await sharp({
    text: {
      text: markup,
      font: `Quicksand ${size}`,
      fontfile: font,
      dpi: 72,
      rgba: true,
    },
  })
    .png()
    .toBuffer();
  const meta = await sharp(buf).metadata();
  const box = await inkBox(buf);
  return {
    buf,
    h: meta.height,
    ink: { left: box.left, top: box.top, w: box.width, h: box.height },
  };
}

// Yoko and the little octopus, in the drawing's own proportions.
const FIG_H = 204;
const duo = globalThis.YokoCharacter.duo("calm").replace(
  /var\((--[\w-]+)\)/g,
  (_, name) => color(name),
);
const [, , vbW, vbH] = duo
  .match(/viewBox="([^"]+)"/)[1]
  .split(" ")
  .map(Number);
const FIG_W = Math.round((FIG_H * vbW) / vbH);
const figure = await sharp(Buffer.from(duo), { density: 300 })
  .resize(FIG_W, FIG_H)
  .png()
  .toBuffer();

const title = await text("Yoko!", 700, 120, T.text);
const lead = await text("Your days, ", 700, 46, T.text);
const hi = await text("in one place.", 700, 46, T.onColor);

// The landing's highlight has 8px side padding and a 5px radius at 40px text; scaled to 46px here.
const k = 46 / 40;
const padX = Math.round(8 * k);
const padY = Math.round(4 * k);
const chipW = hi.ink.w + padX * 2;
const chipH = lead.h + padY * 2;
const chip = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${chipW}" height="${chipH}"><rect width="${chipW}" height="${chipH}" rx="${Math.round(5 * k)}" fill="${T.blue}"/></svg>`,
);

// Figure | title over tagline, centered a bit right of the middle (the page icon covers the bottom left).
const gap = 36;
const groupW = FIG_W + gap + Math.max(title.ink.w, lead.ink.w + 14 + chipW);
const left = Math.round(1040 - groupW / 2);
const textLeft = left + FIG_W + gap;
const titleTop = 232;
const leadTop = titleTop + title.ink.h + 30 - lead.ink.top;
const chipLeft = textLeft + lead.ink.w + 14;

await sharp({
  create: { width: W, height: H, channels: 3, background: T.surface },
})
  .composite([
    { input: figure, left, top: Math.round(H / 2 - FIG_H / 2) },
    {
      input: title.buf,
      left: textLeft - title.ink.left,
      top: titleTop - title.ink.top,
    },
    { input: lead.buf, left: textLeft - lead.ink.left, top: leadTop },
    { input: chip, left: chipLeft, top: leadTop - padY },
    { input: hi.buf, left: chipLeft + padX - hi.ink.left, top: leadTop },
  ])
  .webp({ quality: 92 })
  .toFile(out);
await preview(out, "yoko");
console.log(`yoko: ${out}, ${publicDir}/icons/yoko.svg`);

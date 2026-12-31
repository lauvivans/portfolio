// Hoshi banner and icon, from the app's own drawing and tokens (public/art.svg and
// src/tokens.css in the Hoshi repository, path in HOSHI_REPO).
import { readFileSync, writeFileSync } from "node:fs";
import { sharp, fonts, publicDir, W, H, trimmed, preview } from "../lib.mjs";

const HOSHI = process.env.HOSHI_REPO;
if (!HOSHI)
  throw new Error("Set HOSHI_REPO to a local clone of the Hoshi repository");
const read = (file) =>
  readFileSync(`${HOSHI}/${file}`, "utf8").replaceAll("\r\n", "\n");

const css = read("src/tokens.css");
const token = (name) => {
  const value = css.match(new RegExp(`${name}:\\s*(#[0-9a-f]{6});`))?.[1];
  if (!value) throw new Error(`No color ${name} in Hoshi's tokens.css`);
  return value;
};
const art = read("public/art.svg").replace(/var\((--[\w-]+)\)/g, (_, name) =>
  token(name),
);
const pick = (pattern, name) => {
  const found = art.match(pattern)?.[1];
  if (!found) throw new Error(`No ${name} in Hoshi's art.svg`);
  return found.trim();
};
const base = pick(/<g id="hoshi-base">([\s\S]*?)\n {2}<\/g>/, "hoshi-base");
const star = pick(/<symbol id="star"[^>]*>([\s\S]*?)<\/symbol>/, "star");

// The character in one mood (wish, secret, happy, oops), cropped to the moon plus a small margin.
function hoshi(mood, size) {
  const extra = pick(
    new RegExp(
      `<symbol id="hoshi-${mood}"[^>]*>\\s*<use href="#hoshi-base" />([\\s\\S]*?)</symbol>`,
    ),
    `hoshi-${mood}`,
  );
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="6 6 228 228">\n    ${base}\n    ${extra}\n</svg>\n`;
}

writeFileSync(`${publicDir}/icons/hoshi.svg`, hoshi("wish", 200));

const FIG = 200;
const figure = await sharp(Buffer.from(hoshi("happy", FIG)))
  .png()
  .toBuffer();

async function text(str, file, weight, size, color) {
  const png = await sharp({
    text: {
      text: `<span foreground="${color}">${str}</span>`,
      font: `Zen Maru Gothic ${weight}, ${size}`,
      fontfile: `${fonts}/${file}`,
      dpi: 72,
      rgba: true,
    },
  })
    .png()
    .toBuffer();
  return trimmed(png);
}
const title = await text(
  "Hoshi",
  "ZenMaruGothic-Black-latin.ttf",
  "Black",
  120,
  token("--paper"),
);
const lead = await text(
  "A wishlist for friends and family",
  "ZenMaruGothic-Medium-latin.ttf",
  "Medium",
  40,
  token("--mist"),
);

// The night: stars, and paper strips hanging on both sides, clear of the group in the middle.
const starAt = (x, y, size, color) =>
  `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 24 24" color="${token(color)}">${star}</svg>`;
const strip = (x, y, tilt, color) => `<g transform="rotate(${tilt} ${x} 0)">
  <path d="M${x} 0V${y + 14}" stroke="${token("--night-line")}" stroke-width="3"/>
  <rect x="${x - 29}" y="${y}" width="58" height="160" rx="4" fill="${token(color)}"/>
  <circle cx="${x}" cy="${y + 16}" r="6" fill="${token("--night")}"/>
  ${starAt(x - 15, y + 38, 30, "--paper")}
  <path d="M${x - 13} ${y + 94}H${x + 13}M${x - 13} ${y + 112}H${x + 13}M${x - 13} ${y + 130}H${x + 5}" stroke="${token("--ink")}" stroke-width="4" stroke-linecap="round"/>
</g>`;
const night =
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
<rect width="${W}" height="${H}" fill="${token("--night")}"/>
${starAt(500, 130, 20, "--night-line")}${starAt(700, 90, 26, "--moon")}${starAt(980, 140, 18, "--night-line")}
${starAt(1290, 80, 22, "--moon")}${starAt(1480, 165, 18, "--night-line")}${starAt(600, 500, 18, "--night-line")}
${starAt(860, 540, 22, "--moon")}${starAt(1180, 490, 18, "--night-line")}${starAt(1420, 530, 26, "--moon")}
${starAt(60, 250, 22, "--moon")}${starAt(410, 290, 18, "--night-line")}${starAt(1935, 360, 22, "--moon")}
${strip(180, 240, 2, "--coral")}${strip(320, 205, -1, "--sky")}
${strip(1630, 225, 1, "--leaf")}${strip(1750, 260, -1, "--moon")}${strip(1870, 200, -2, "--coral")}
</svg>`);

// Figure | title over tagline, a bit right of the middle (the page icon covers the bottom left).
const gap = 40;
const lineGap = 28;
const groupW = FIG + gap + Math.max(title.info.width, lead.info.width);
const left = Math.round(1030 - groupW / 2);
const textLeft = left + FIG + gap;
const textH = title.info.height + lineGap + lead.info.height;
const titleTop = Math.round(H / 2 - textH / 2);

const out = `${publicDir}/banners/hoshi.webp`;
await sharp(night)
  .composite([
    { input: figure, left, top: Math.round(H / 2 - FIG / 2) },
    { input: title.data, left: textLeft, top: titleTop },
    {
      input: lead.data,
      left: textLeft,
      top: titleTop + title.info.height + lineGap,
    },
  ])
  .webp({ quality: 92 })
  .toFile(out);
await preview(out, "hoshi");
console.log(
  `hoshi: ${out}, ${publicDir}/icons/hoshi.svg (group x ${left} to ${left + groupW})`,
);

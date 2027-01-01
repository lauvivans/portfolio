// Kura banner and icon, drawn by the character and tile code of Kura's prototype
// (design/ in the Kura repository, path in KURA_REPO).
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { sharp, fonts, publicDir, W, H, trimmed, preview } from "../lib.mjs";

const KURA = process.env.KURA_REPO;
if (!KURA)
  throw new Error("Set KURA_REPO to a local clone of the Kura repository");

// Browser scripts: they put kuraSvg() and tile() on window.
globalThis.window = globalThis;
await import(pathToFileURL(`${KURA}/design/kura.js`).href);
await import(pathToFileURL(`${KURA}/design/tiles.js`).href);

// Light theme colors: the SVG renderer has no CSS variables or light-dark().
const css = readFileSync(`${KURA}/design/tokens.css`, "utf8");
const token = (name) => {
  const value = css.match(
    new RegExp(`${name}:\\s*(?:light-dark\\()?(#[0-9a-f]{3,6})\\b`),
  )?.[1];
  if (!value) throw new Error(`No color ${name} in Kura's tokens.css`);
  return value;
};
const colored = (svg) =>
  svg.replace(/var\((--[\w-]+)\)/g, (_, name) => token(name));

// One of the prototype's SVGs, placed in a box.
const place = (svg, x, y, w, h) =>
  colored(svg).replace(
    "<svg",
    `<svg x="${x}" y="${y}" width="${w}" height="${h}"`,
  );

// A home tile: the drawing on its ground, with the prototype's 16px corner on a 68px tile.
const tile = (name, x, y, size, turn = 0) => {
  const html = globalThis.tile(name);
  const ground = html.match(/--ground:var\((--[\w-]+)\)/)[1];
  const svg = html.match(/<svg[\s\S]*<\/svg>/)[0];
  const id = `${name}-${x}`;
  return `<g transform="rotate(${turn} ${x + size / 2} ${y + size / 2})">
<clipPath id="${id}"><rect x="${x}" y="${y}" width="${size}" height="${size}" rx="${(size * 16) / 68}"/></clipPath>
<g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${size}" height="${size}" fill="${token(ground)}"/>${place(svg, x, y, size, size)}</g></g>`;
};

const doc = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>\n`;

// Icon: Kura's own tile on the home.
writeFileSync(
  `${publicDir}/icons/kura.svg`,
  doc(200, 200, tile("kura", 0, 0, 200)),
);

// Text in Quicksand, the app's font.
async function text(str, weight, size, color) {
  const png = await sharp({
    text: {
      text: `<span weight="${weight}" foreground="${color}">${str}</span>`,
      font: `Quicksand ${size}`,
      fontfile: `${fonts}/Quicksand.ttf`,
      dpi: 72,
      rgba: true,
    },
  })
    .png()
    .toBuffer();
  return trimmed(png);
}
const title = await text("Kura", 700, 120, token("--text-default"));
const lead = await text(
  "Everything you want to see, read and visit",
  600,
  36,
  token("--text-muted"),
);

// Portrait | title over tagline, a bit right of the middle (the page icon covers the bottom left).
const FIG = 196;
const gap = 40;
const lineGap = 28;
const groupW = FIG + gap + Math.max(title.info.width, lead.info.width);
const left = Math.round(1040 - groupW / 2);
const top = Math.round(H / 2 - FIG / 2);
const textLeft = left + FIG + gap;
const textH = title.info.height + lineGap + lead.info.height;
const titleTop = Math.round(H / 2 - textH / 2);

// The home's round portrait, with its tiles on both sides: the rows above and below the
// middle band only show on phones, which cut the sides.
const T = 116;
const scene = doc(
  W,
  H,
  `<rect width="${W}" height="${H}" fill="${token("--bg-page")}"/>
<clipPath id="portrait"><circle cx="${left + FIG / 2}" cy="${H / 2}" r="${FIG / 2}"/></clipPath>
<g clip-path="url(#portrait)"><rect x="${left}" y="${top}" width="${FIG}" height="${FIG}" fill="${token("--bg-card")}"/>${place(globalThis.kuraSvg("retrato"), left, top, FIG, FIG)}</g>
${tile("lugares", 24, 260, T, -6)}${tile("filmes", 168, 240, T, 5)}${tile("links", 308, 265, T, -4)}
${tile("animes", 1580, 262, T, 5)}${tile("galeria", 1722, 240, T, -5)}${tile("jogos", 1865, 264, T, 6)}
${tile("colecoes", 560, 50, T, -5)}${tile("buscar", 800, 66, T, 4)}${tile("sortear", 1040, 48, T, -4)}${tile("guardar", 1280, 64, T, 5)}
${tile("links", 640, 470, T, 5)}${tile("galeria", 880, 456, T, -4)}${tile("filmes", 1120, 472, T, 4)}${tile("lugares", 1360, 458, T, -5)}`,
);

const out = `${publicDir}/banners/kura.webp`;
await sharp(Buffer.from(scene))
  .composite([
    { input: title.data, left: textLeft, top: titleTop },
    {
      input: lead.data,
      left: textLeft,
      top: titleTop + title.info.height + lineGap,
    },
  ])
  .webp({ quality: 92 })
  .toFile(out);
await preview(out, "kura");
console.log(
  `kura: ${out}, ${publicDir}/icons/kura.svg (group x ${left} to ${left + groupW})`,
);

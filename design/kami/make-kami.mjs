// Kami banner and the page icons: the character from the Kami repository, having coffee.
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { sharp, fonts, publicDir, W, H, preview, trimmed } from "../lib.mjs";

const repo = process.env.KAMI_REPO ?? `${import.meta.dirname}/../../../kami`;
const { scenes, icon, textured, recolor, BACKGROUND, TABLE, TABLE_Y, INK } =
  await import(
    pathToFileURL(`${repo}/docs/design/kami-character/kami.mjs`).href
  );

// This site's version of her, for the icons: wavy light brown hair and lighter skin. The banner keeps the original.
const colors = {
  hair: "#8f5a36",
  hairLight: "#b17a50",
  skin: "#dd9a74",
  skinShade: "#b97453",
};

// Wavy hair behind her head and shoulders: round on top, then a wave down each side. The sides are
// out of step, so they don't mirror each other.
const wave = (y, size, offset) =>
  size * Math.sin(((y - 105) / 60) * 2 * Math.PI + offset);
const edge = (y) =>
  y < 132
    ? 89 * Math.sqrt(Math.max(0, 1 - ((132 - y) / 85.7) ** 2))
    : 89 + (y - 132) * 0.13;
const points = (from, to, x) => {
  const list = [];
  for (let y = from; y <= to; y += 2) list.push(`${x(y).toFixed(1)} ${y}`);
  return list;
};
const side = (dir, offset) =>
  points(46, 300, (y) => {
    const grow = Math.min(1, Math.max(0, (y - 105) / 70));
    return 200 + dir * (edge(y) + grow * wave(y, 9, offset));
  });
const strand = (dir, offset, x, from, to) =>
  "M" +
  points(
    from,
    to,
    (y) => 200 + dir * (x + 0.13 * (y - from) + wave(y, 7, offset)),
  ).join("L");
const strands = [
  [-1, 0],
  [1, 0.9],
].flatMap(([dir, offset]) => [
  strand(dir, offset, 66, 122, 274),
  strand(dir, offset, 78, 190, 284),
]);
const wavyHair =
  `<path d="M${[...side(-1, 0), ...side(1, 0.9).reverse()].join("L")}Z" fill="${colors.hair}"/>` +
  `<path d="${strands.join("")}" fill="none" stroke="${colors.hairLight}" stroke-width="4" stroke-linecap="round"/>`;

// Swaps the straight hair of the original (its shape and the light strands drawn right after it).
const straightHair =
  /<path d="M200 54[^"]*" fill="[^"]*" class="hair"\s*\/><path [^>]*\/>/g;
const ours = (svg) => {
  if (!svg.match(straightHair))
    throw new Error("Kami's hair changed: update straightHair");
  return recolor(svg.replace(straightHair, wavyHair), colors);
};

// Icon file → scene
const icons = {
  kami: "mug",
  about: "togo",
  writing: "book",
  certifications: "latte",
  college: "pour",
  contact: "two",
  courses: "press",
  events: "iced",
  freelance: "laptop",
  "honors-and-awards": "tower",
  publications: "sip",
  volunteering: "cake",
  projects: "moka",
};
await Promise.all(
  Object.entries(icons).map(async ([file, scene]) =>
    writeFileSync(
      `${publicDir}/icons/${file}.png`,
      await sharp(Buffer.from(ours(icon(scene))), { density: 144 })
        .resize(512, 512)
        .png({ palette: true })
        .toBuffer(),
    ),
  ),
);

const text = async (content, weight, size) =>
  trimmed(
    await sharp({
      text: {
        text: `<span weight="${weight}" foreground="${INK}">${content}</span>`,
        font: `Open Sans ${size}`,
        fontfile: `${fonts}/OpenSans.ttf`,
        dpi: 72,
        rgba: true,
      },
    })
      .png()
      .toBuffer(),
  );
const title = await text("Kami", 700, 120);
const tag = await text("Your notion-based portfolio builder", 600, 36);

// Kami sits at a table that runs along the whole banner, with the text on her right.
const scale = 0.66;
const x = 500;
const y = 186;
const tableTop = y + TABLE_Y * scale;
const art =
  `<g transform="translate(${x} ${y}) scale(${scale})">${scenes.mug()}</g>` +
  `<path d="M-10 ${tableTop}H${W + 10}V${H + 10}H-10Z" fill="${TABLE}"/>`;
const gap = 26;
const left = Math.round(x + 400 * scale + 14);
const top = Math.round(306 - (title.info.height + gap + tag.info.height) / 2);

const out = `${publicDir}/banners/kami.webp`;
await sharp(
  Buffer.from(
    textured(
      W,
      H,
      [0, 0, W, H],
      `<rect width="${W}" height="${H}" fill="${BACKGROUND}"/>`,
      art,
    ),
  ),
)
  .composite([
    { input: title.data, left, top },
    { input: tag.data, left, top: top + title.info.height + gap },
  ])
  .webp({ quality: 75 })
  .toFile(out);
await preview(out, "kami");
console.log(`kami: ${out} and ${Object.keys(icons).length} icons`);

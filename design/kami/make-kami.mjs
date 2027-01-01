// Kami banner and the page icons: the character from the Kami repository, having coffee.
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { sharp, fonts, publicDir, W, H, preview, trimmed } from "../lib.mjs";

const repo = process.env.KAMI_REPO ?? `${import.meta.dirname}/../../../kami`;
const { scenes, icon, textured, recolor, BACKGROUND, TABLE, TABLE_Y, INK } =
  await import(
    pathToFileURL(`${repo}/docs/design/kami-character/kami.mjs`).href
  );

// Kami's own page shows her as she is in the project. The other pages use this site's version.
const colors = {
  hair: "#8f5a36",
  hairLight: "#b17a50",
  skin: "#dd9a74",
  skinShade: "#b97453",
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
      await sharp(
        Buffer.from(
          file === "kami" ? icon(scene) : recolor(icon(scene), colors),
        ),
        { density: 144 },
      )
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

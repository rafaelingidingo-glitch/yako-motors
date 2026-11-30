import sharp from "sharp";

const src = "/home/z/my-project/upload/yako logo.jpg";
const out = "/home/z/my-project/public/images/yako-logo.png";

const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });

const { width, height, channels } = info;
for (let i = 0; i < data.length; i += channels) {
  const r = data[i];
  const g = data[i + 1];
  const b = data[i + 2];
  // near-white -> transparent, with soft falloff for anti-aliasing
  const min = Math.min(r, g, b);
  const max = Math.max(r, g, b);
  const isLight = min > 235 && max - min < 18;
  if (isLight) {
    data[i + 3] = 0;
  } else if (min > 210 && max - min < 25) {
    data[i + 3] = Math.max(0, 255 - (min - 210) * 12);
  }
}

await sharp(data, { raw: { width, height, channels } })
  .png()
  .toFile(out);

console.log("Logo processed:", width, "x", height);

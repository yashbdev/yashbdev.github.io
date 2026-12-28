import "server-only";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

/** Pixel size of a PNG, JPEG or WebP file, read from its header. */
function imageSize(path: string): [width: number, height: number] | undefined {
  const data = readFileSync(path);
  if (data.toString("latin1", 1, 4) === "PNG") return [data.readUInt32BE(16), data.readUInt32BE(20)];
  if (data.toString("latin1", 8, 12) === "WEBP") {
    const kind = data.toString("latin1", 12, 16);
    if (kind === "VP8X") return [data.readUIntLE(24, 3) + 1, data.readUIntLE(27, 3) + 1];
    if (kind === "VP8 ") return [data.readUInt16LE(26) & 0x3fff, data.readUInt16LE(28) & 0x3fff];
    const bits = data.readUInt32LE(21);
    return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1];
  }
  if (data[0] === 0xff && data[1] === 0xd8) {
    for (let at = 2; at < data.length;) {
      const marker = data[at + 1];
      // Start-of-frame markers hold the size; C4, C8 and CC are other segments.
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return [data.readUInt16BE(at + 7), data.readUInt16BE(at + 5)];
      }
      at += 2 + data.readUInt16BE(at + 2);
    }
  }
  return undefined;
}

/**
 * Add each picture's width and height, so the page does not move while it loads, and offer the
 * 800px copy (<name>-800.webp) to small screens where one exists. Stops the build when a
 * picture is missing. The full-screen viewer keeps the original only.
 */
export function withImageSizes(html: string, slug: string) {
  return html.replace(/<img\b[^>]*?\ssrc="\.\.\/\.\.\/(assets\/[^"?]+)[^"]*"[^>]*>/g, (tag, file: string) => {
    const path = join(process.cwd(), file);
    if (!existsSync(path)) throw new Error(`Case study ${slug} uses a missing image: ${file}`);
    if (tag.includes("data-modal-image")) return tag;
    let extra = "";
    const size = /\.(?:png|jpe?g|webp)$/.test(file) ? imageSize(path) : undefined;
    if (size && !/\swidth="/.test(tag)) extra += ` width="${size[0]}" height="${size[1]}"`;
    const small = file.replace(/\.jpg$/, "-800.webp");
    if (size && small !== file && existsSync(join(process.cwd(), small))) {
      const src = tag.match(/\ssrc="([^"]+)"/)![1];
      extra += ` srcset="../../${small} 800w, ${src} ${size[0]}w" sizes="(max-width: 1290px) 90vw, 1160px"`;
    }
    return tag.replace(/^<img/, `<img${extra}`);
  });
}

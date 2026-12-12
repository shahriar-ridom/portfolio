/**
 * Checks an uploaded image by its bytes, not its name or the browser's claimed type,
 * and reads its size so pages can reserve space for it (no layout shift).
 */
export const imageLimits = { maxBytes: 4 * 1024 * 1024, maxSide: 8000 } as const;

export type ImageInfo = { type: "image/png" | "image/jpeg" | "image/webp"; ext: "png" | "jpg" | "webp"; width: number; height: number };

const u16be = (b: Uint8Array, i: number) => (b[i] << 8) | b[i + 1];
const u16le = (b: Uint8Array, i: number) => b[i] | (b[i + 1] << 8);
const u24le = (b: Uint8Array, i: number) => b[i] | (b[i + 1] << 8) | (b[i + 2] << 16);
const u32be = (b: Uint8Array, i: number) => ((b[i] << 24) >>> 0) + ((b[i + 1] << 16) | (b[i + 2] << 8) | b[i + 3]);
const ascii = (b: Uint8Array, i: number, n: number) => String.fromCharCode(...b.subarray(i, i + n));

function jpegSize(b: Uint8Array): { width: number; height: number } | null {
  let i = 2;
  while (i + 9 < b.length) {
    if (b[i] !== 0xff) return null;
    const marker = b[i + 1];
    if (marker === 0xd8 || (marker >= 0xd0 && marker <= 0xd7) || marker === 0x01) {
      i += 2;
      continue;
    }
    const len = u16be(b, i + 2);
    // SOF0..SOF15, except DHT (C4), JPG (C8) and DAC (CC), carry the frame size.
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { height: u16be(b, i + 5), width: u16be(b, i + 7) };
    }
    i += 2 + len;
  }
  return null;
}

export function readImageInfo(b: Uint8Array): ImageInfo | null {
  if (b.length < 30) return null;
  // PNG: signature, then IHDR width and height.
  if (b[0] === 0x89 && ascii(b, 1, 3) === "PNG" && ascii(b, 12, 4) === "IHDR") {
    return { type: "image/png", ext: "png", width: u32be(b, 16), height: u32be(b, 20) };
  }
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) {
    const size = jpegSize(b);
    return size ? { type: "image/jpeg", ext: "jpg", ...size } : null;
  }
  if (ascii(b, 0, 4) === "RIFF" && ascii(b, 8, 4) === "WEBP") {
    const chunk = ascii(b, 12, 4);
    if (chunk === "VP8X") return { type: "image/webp", ext: "webp", width: u24le(b, 24) + 1, height: u24le(b, 27) + 1 };
    if (chunk === "VP8 " && b.length >= 30) return { type: "image/webp", ext: "webp", width: u16le(b, 26) & 0x3fff, height: u16le(b, 28) & 0x3fff };
    if (chunk === "VP8L" && b[20] === 0x2f) {
      const bits = b[21] | (b[22] << 8) | (b[23] << 16) | (b[24] << 24);
      return { type: "image/webp", ext: "webp", width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
  }
  return null;
}

/** Returns an error message for the person, or the image's details. */
export function checkImage(bytes: Uint8Array): { ok: true; info: ImageInfo } | { ok: false; message: string } {
  if (bytes.length === 0) return { ok: false, message: "Choose an image file." };
  if (bytes.length > imageLimits.maxBytes) return { ok: false, message: "That image is over 4 MB. Save it smaller and try again." };
  const info = readImageInfo(bytes);
  if (!info) return { ok: false, message: "Upload a PNG, JPEG or WebP image." };
  if (!info.width || !info.height || info.width > imageLimits.maxSide || info.height > imageLimits.maxSide)
    return { ok: false, message: "That image's size couldn't be read, or it's over 8000 pixels on a side." };
  return { ok: true, info };
}

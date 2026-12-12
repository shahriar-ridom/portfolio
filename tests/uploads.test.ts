import { describe, expect, it } from "vitest";
import { checkImage, readImageInfo } from "@/lib/image-file";
import { signR2Request } from "@/lib/r2";

const png = (w: number, h: number) => {
  const b = new Uint8Array(40);
  b.set([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13, 0x49, 0x48, 0x44, 0x52]);
  new DataView(b.buffer).setUint32(16, w);
  new DataView(b.buffer).setUint32(20, h);
  return b;
};

const jpeg = (w: number, h: number) =>
  new Uint8Array([
    0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, ...new Array(14).fill(0),
    0xff, 0xc0, 0x00, 0x11, 0x08, h >> 8, h & 0xff, w >> 8, w & 0xff, 0x03, ...new Array(12).fill(0),
  ]);

const webpVp8x = (w: number, h: number) => {
  const b = new Uint8Array(40);
  b.set([...Buffer.from("RIFF"), 0, 0, 0, 0, ...Buffer.from("WEBPVP8X")]);
  const W = w - 1;
  const H = h - 1;
  b.set([W & 0xff, (W >> 8) & 0xff, (W >> 16) & 0xff, H & 0xff, (H >> 8) & 0xff, (H >> 16) & 0xff], 24);
  return b;
};

describe("readImageInfo", () => {
  it("reads PNG, JPEG and WebP sizes from the file itself", () => {
    expect(readImageInfo(png(1200, 800))).toMatchObject({ type: "image/png", width: 1200, height: 800 });
    expect(readImageInfo(jpeg(640, 480))).toMatchObject({ type: "image/jpeg", width: 640, height: 480 });
    expect(readImageInfo(webpVp8x(1600, 900))).toMatchObject({ type: "image/webp", width: 1600, height: 900 });
  });

  it("refuses anything else, whatever the file is called", () => {
    const svg = new TextEncoder().encode('<svg xmlns="http://www.w3.org/2000/svg" onload="alert(1)"></svg>');
    expect(readImageInfo(svg)).toBeNull();
    expect(checkImage(svg)).toMatchObject({ ok: false });
  });
});

describe("checkImage", () => {
  it("rejects empty, huge and oversized images", () => {
    expect(checkImage(new Uint8Array())).toMatchObject({ ok: false });
    expect(checkImage(png(9000, 10))).toMatchObject({ ok: false });
    expect(checkImage(new Uint8Array(4 * 1024 * 1024 + 1))).toMatchObject({ ok: false });
    expect(checkImage(png(100, 100))).toMatchObject({ ok: true });
  });
});

describe("signR2Request", () => {
  it("matches an independent Signature Version 4 calculation", () => {
    const { url, headers } = signR2Request({
      method: "PUT",
      config: { accountId: "acct", accessKeyId: "AKID", secretAccessKey: "SECRET", bucket: "bkt", publicUrl: "https://img.example.com" },
      key: "case-studies/x/a b.png",
      body: new TextEncoder().encode("hello"),
      contentType: "image/png",
      now: new Date("2026-12-12T08:30:00Z"),
    });
    expect(url).toBe("https://acct.r2.cloudflarestorage.com/bkt/case-studies/x/a%20b.png");
    expect(headers["x-amz-date"]).toBe("20261212T083000Z");
    expect(headers.authorization).toBe(
      "AWS4-HMAC-SHA256 Credential=AKID/20261212/auto/s3/aws4_request, SignedHeaders=content-type;host;x-amz-content-sha256;x-amz-date, Signature=e9515a8544a3e9351f47fc262db06a229b2ca0c4be3e66787c52da807e8bd4f9",
    );
  });
});

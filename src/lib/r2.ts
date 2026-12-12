import "server-only";
import { createHash, createHmac } from "node:crypto";

/**
 * Minimal Cloudflare R2 client (S3 API, Signature Version 4) for case study images.
 * No SDK: two requests (PUT and DELETE) don't need one.
 *
 * Environment (set in Vercel and .env.local, never in code):
 *   R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET, R2_PUBLIC_URL
 */
type R2Config = { accountId: string; accessKeyId: string; secretAccessKey: string; bucket: string; publicUrl: string };

export function r2Config(): R2Config | null {
  const { R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET, R2_PUBLIC_URL } = process.env;
  if (!R2_ACCOUNT_ID || !R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY || !R2_BUCKET || !R2_PUBLIC_URL) return null;
  return {
    accountId: R2_ACCOUNT_ID,
    accessKeyId: R2_ACCESS_KEY_ID,
    secretAccessKey: R2_SECRET_ACCESS_KEY,
    bucket: R2_BUCKET,
    publicUrl: R2_PUBLIC_URL.replace(/\/$/, ""),
  };
}

const sha256Hex = (data: string | Uint8Array) => createHash("sha256").update(data).digest("hex");
const hmac = (key: string | Buffer, data: string) => createHmac("sha256", key).update(data).digest();

/** RFC 3986 encoding, keeping "/" between key segments. */
const encodeKey = (key: string) => key.split("/").map((s) => encodeURIComponent(s).replace(/[!'()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`)).join("/");

/** Builds the signed headers for one request. Exported for tests. */
export function signR2Request({
  method,
  config,
  key,
  body,
  contentType,
  now = new Date(),
}: {
  method: "PUT" | "DELETE";
  config: R2Config;
  key: string;
  body?: Uint8Array;
  contentType?: string;
  now?: Date;
}): { url: string; headers: Record<string, string> } {
  const host = `${config.accountId}.r2.cloudflarestorage.com`;
  const path = `/${config.bucket}/${encodeKey(key)}`;
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, "");
  const day = amzDate.slice(0, 8);
  const payloadHash = sha256Hex(body ?? "");

  const headers: Record<string, string> = {
    host,
    "x-amz-content-sha256": payloadHash,
    "x-amz-date": amzDate,
    ...(contentType ? { "content-type": contentType } : {}),
  };
  const signedHeaderNames = Object.keys(headers).sort();
  const canonicalHeaders = signedHeaderNames.map((h) => `${h}:${headers[h]}\n`).join("");
  const signedHeaders = signedHeaderNames.join(";");
  const canonicalRequest = [method, path, "", canonicalHeaders, signedHeaders, payloadHash].join("\n");

  const scope = `${day}/auto/s3/aws4_request`;
  const stringToSign = ["AWS4-HMAC-SHA256", amzDate, scope, sha256Hex(canonicalRequest)].join("\n");
  const signingKey = hmac(hmac(hmac(hmac(`AWS4${config.secretAccessKey}`, day), "auto"), "s3"), "aws4_request");
  const signature = createHmac("sha256", signingKey).update(stringToSign).digest("hex");

  const { host: _host, ...sent } = headers;
  void _host;
  return {
    url: `https://${host}${path}`,
    headers: {
      ...sent,
      authorization: `AWS4-HMAC-SHA256 Credential=${config.accessKeyId}/${scope}, SignedHeaders=${signedHeaders}, Signature=${signature}`,
    },
  };
}

export async function r2Put(key: string, body: Uint8Array, contentType: string): Promise<string> {
  const config = r2Config();
  if (!config) throw new Error("R2 isn't configured.");
  const { url, headers } = signR2Request({ method: "PUT", config, key, body, contentType });
  const res = await fetch(url, {
    method: "PUT",
    headers: { ...headers, "cache-control": "public, max-age=31536000, immutable" },
    body: Buffer.from(body),
  });
  if (!res.ok) throw new Error(`R2 upload failed with status ${res.status}`);
  return `${config.publicUrl}/${encodeKey(key)}`;
}

/** Best effort: a leftover file costs a few bytes, a failed save would cost the user's work. */
export async function r2Delete(key: string): Promise<void> {
  const config = r2Config();
  if (!config) return;
  try {
    const { url, headers } = signR2Request({ method: "DELETE", config, key });
    await fetch(url, { method: "DELETE", headers });
  } catch (err) {
    console.error("R2 delete failed", key, err);
  }
}

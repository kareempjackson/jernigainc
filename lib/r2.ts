import { createHash, createHmac } from "node:crypto";

/**
 * Cloudflare R2, spoken to over its S3-compatible API. Server only: reads the
 * R2_* variables from the environment (.env.local in development, the host's
 * settings in production) and never sends them to the browser.
 */

const REGION = "auto";
const SERVICE = "s3";

function config() {
  const {
    R2_ACCOUNT_ID: account,
    R2_ACCESS_KEY_ID: accessKey,
    R2_SECRET_ACCESS_KEY: secret,
    R2_BUCKET: bucket,
    R2_PUBLIC_URL: publicUrl,
  } = process.env;
  if (!account || !accessKey || !secret || !bucket || !publicUrl) {
    throw new Error(
      "R2 is not configured: set R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET and R2_PUBLIC_URL.",
    );
  }
  return {
    accessKey,
    secret,
    bucket,
    host: `${account}.r2.cloudflarestorage.com`,
    publicUrl: publicUrl.replace(/\/+$/, ""),
  };
}

const sha256 = (data: string) =>
  createHash("sha256").update(data).digest("hex");
const hmac = (key: Buffer | string, data: string) =>
  createHmac("sha256", key).update(data).digest();

/** RFC 3986 encoding, as AWS Signature V4 expects. */
const encode = (text: string) =>
  encodeURIComponent(text).replace(
    /[!'()*]/g,
    (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`,
  );

/**
 * A link that lets its holder make one request to the bucket without knowing
 * the keys (AWS Signature V4, signed in the query string). `key` is the
 * object's path in the bucket; leave it empty for a bucket-level request.
 */
export function presign({
  method,
  key = "",
  query = {},
  expires = 900,
}: {
  method: "GET" | "PUT" | "HEAD";
  key?: string;
  query?: Record<string, string>;
  /** Seconds the link stays valid. */
  expires?: number;
}) {
  const { accessKey, secret, bucket, host } = config();
  const now = new Date().toISOString().replace(/[-:]|\.\d{3}/g, "");
  const day = now.slice(0, 8);
  const scope = `${day}/${REGION}/${SERVICE}/aws4_request`;
  const path = `/${bucket}${key ? `/${key.split("/").map(encode).join("/")}` : ""}`;

  const params: Record<string, string> = {
    ...query,
    "X-Amz-Algorithm": "AWS4-HMAC-SHA256",
    "X-Amz-Credential": `${accessKey}/${scope}`,
    "X-Amz-Date": now,
    "X-Amz-Expires": String(expires),
    "X-Amz-SignedHeaders": "host",
  };
  const canonicalQuery = Object.keys(params)
    .sort()
    .map((name) => `${encode(name)}=${encode(params[name])}`)
    .join("&");

  const request = [
    method,
    path,
    canonicalQuery,
    `host:${host}\n`,
    "host",
    "UNSIGNED-PAYLOAD",
  ].join("\n");
  const toSign = ["AWS4-HMAC-SHA256", now, scope, sha256(request)].join("\n");

  const signingKey = [day, REGION, SERVICE, "aws4_request"].reduce<
    Buffer | string
  >((k, part) => hmac(k, part), `AWS4${secret}`);
  const signature = hmac(signingKey, toSign).toString("hex");

  return `https://${host}${path}?${canonicalQuery}&X-Amz-Signature=${signature}`;
}

/** The public address of an object in the bucket. */
export function publicUrlOf(key: string) {
  return `${config().publicUrl}/${key.split("/").map(encode).join("/")}`;
}

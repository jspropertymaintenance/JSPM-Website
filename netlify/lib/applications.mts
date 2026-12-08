import { createHmac, timingSafeEqual } from "node:crypto";
import { getStore } from "@netlify/blobs";

// Uploaded files are kept in private Netlify Blobs stores. Nothing in them has a
// public URL: files are only read back through the download function, and only
// with a link signed using SUBCONTRACTOR_LINK_SECRET.

export const MAX_FILE_BYTES = 10 * 1024 * 1024;
export const CHUNK_BYTES = 3 * 1024 * 1024; // keeps each request under the function payload limit
export const MAX_PARTS = Math.ceil(MAX_FILE_BYTES / CHUNK_BYTES);

export const ALLOWED_TYPES: Record<string, string> = {
  pdf: "application/pdf",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  heic: "image/heic",
  heif: "image/heif",
};

export const APP_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
export const FILE_ID = /^[a-z0-9_-]{1,40}$/;

export type FileMeta = { name: string; type: string; size: number; parts: number; uploadedAt: string };

// Each kind of upload has its own store. Quote photos accept images only.
export const KINDS = {
  subcontractor: { store: "subcontractor-applications", imagesOnly: false },
  quote: { store: "quote-photos", imagesOnly: true },
} as const;
export type Kind = keyof typeof KINDS;
export const isKind = (value: string): value is Kind => Object.hasOwn(KINDS, value);

export const store = (kind: Kind) => getStore({ name: KINDS[kind].store, consistency: "strong" });

export const isConfigured = () => (process.env.SUBCONTRACTOR_LINK_SECRET ?? "").length >= 32;

function secret(): string {
  const value = process.env.SUBCONTRACTOR_LINK_SECRET;
  if (!value || value.length < 32) throw new Error("SUBCONTRACTOR_LINK_SECRET is not set");
  return value;
}

// Subcontractor links keep their original format so links already emailed still work.
export const sign = (app: string, file: string, kind: Kind) =>
  createHmac("sha256", secret())
    .update(kind === "subcontractor" ? `${app}/${file}` : `${kind}:${app}/${file}`)
    .digest("base64url");

export function verify(app: string, file: string, signature: string, kind: Kind): boolean {
  const expected = Buffer.from(sign(app, file, kind));
  const given = Buffer.from(signature);
  return expected.length === given.length && timingSafeEqual(expected, given);
}

export function downloadUrl(origin: string, app: string, file: string, kind: Kind): string {
  const params = new URLSearchParams({ a: app, f: file, s: sign(app, file, kind) });
  if (kind !== "subcontractor") params.set("k", kind);
  return `${origin}/api/file?${params}`;
}

export const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

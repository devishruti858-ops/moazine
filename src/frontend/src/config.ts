// Storage upload helper used by the Issues page media upload tile.
// Uploads raw bytes to the platform object-storage via the core-infrastructure
// config loader, returning a public direct URL for the stored file.

import { loadConfig } from "@caffeineai/core-infrastructure";

/**
 * Upload a byte array to the platform's object storage.
 *
 * @param bytes       Raw file bytes to upload
 * @param onProgress  Optional callback receiving 0-100 progress values
 * @returns           Public direct URL for the uploaded file
 */
export async function uploadBytesToStorage(
  bytes: Uint8Array,
  onProgress?: (pct: number) => void,
): Promise<string> {
  try {
    onProgress?.(5);

    const config = await loadConfig();
    const gatewayUrl = config.storage_gateway_url;
    const bucketName = config.bucket_name ?? "default-bucket";
    const projectId = config.project_id;

    onProgress?.(15);

    // Build a SHA-256-ish key from a random UUID for the file name.
    const key = crypto.randomUUID().replace(/-/g, "");

    const formData = new FormData();
    const blob = new Blob([new Uint8Array(bytes)], { type: "application/octet-stream" });
    formData.append("file", blob, key);
    formData.append("bucket", bucketName);
    formData.append("project_id", projectId);

    onProgress?.(30);

    const uploadUrl = `${gatewayUrl}/upload`;
    const response = await fetch(uploadUrl, {
      method: "POST",
      body: formData,
    });

    onProgress?.(85);

    if (!response.ok) {
      // Fall back to a base64 data URL so the post is still visible.
      return encodeToDataUrl(bytes, onProgress);
    }

    const json = (await response.json()) as { hash?: string; url?: string };
    onProgress?.(100);

    if (json.url) return json.url;
    if (json.hash) return `${gatewayUrl}/file/${json.hash}`;

    // Gateway didn't return a URL — fall back.
    return encodeToDataUrl(bytes, onProgress);
  } catch {
    // Network error or missing config — fall back to inline data URL so the
    // media is still visible without crashing the page.
    return encodeToDataUrl(bytes, onProgress);
  }
}

/** Encode bytes as a base64 data URL (fallback when storage is unavailable). */
function encodeToDataUrl(
  bytes: Uint8Array,
  onProgress?: (pct: number) => void,
): string {
  onProgress?.(90);
  let binary = "";
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  const base64 = btoa(binary);
  // Detect common image/video MIME types from magic bytes.
  const mime = detectMimeType(bytes);
  onProgress?.(100);
  return `data:${mime};base64,${base64}`;
}

function detectMimeType(bytes: Uint8Array): string {
  if (bytes[0] === 0xff && bytes[1] === 0xd8) return "image/jpeg";
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47
  )
    return "image/png";
  if (bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46)
    return "image/gif";
  if (bytes[0] === 0x00 && bytes[1] === 0x00 && bytes[4] === 0x66)
    return "video/mp4";
  return "application/octet-stream";
}

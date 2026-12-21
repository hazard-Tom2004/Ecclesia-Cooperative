import { createHash, randomUUID } from "node:crypto";

const ADVERTISEMENT_FOLDER = "ecclesia/advertisements";

export type AdvertisementAsset = {
  publicId: string;
  secureUrl: string;
  createdAt: string;
  format: string;
};

function cloudinaryConfig() {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  return cloudName && apiKey && apiSecret ? { cloudName, apiKey, apiSecret } : null;
}

function cloudinaryAuth(apiKey: string, apiSecret: string) {
  return `Basic ${Buffer.from(`${apiKey}:${apiSecret}`).toString("base64")}`;
}

export async function listAdvertisementAssets(): Promise<AdvertisementAsset[]> {
  const config = cloudinaryConfig();
  if (!config) return [];
  const base = `https://api.cloudinary.com/v1_1/${encodeURIComponent(config.cloudName)}/resources`;
  const headers = { Authorization: cloudinaryAuth(config.apiKey, config.apiSecret) };
  type Resource = { public_id: string; secure_url: string; created_at: string; format: string; resource_type?: string };
  const resources = new Map<string, Resource>();

  async function collect(byFolder: boolean) {
    let cursor: string | undefined;
    do {
      const url = new URL(`${base}/${byFolder ? "by_asset_folder" : "image/upload"}`);
      url.searchParams.set(byFolder ? "asset_folder" : "prefix", byFolder ? ADVERTISEMENT_FOLDER : `${ADVERTISEMENT_FOLDER}/`);
      url.searchParams.set("max_results", "500");
      if (cursor) url.searchParams.set("next_cursor", cursor);
      const response = await fetch(url, { headers, cache: "no-store" });
      // Fixed-folder environments do not support the asset-folder endpoint.
      if (byFolder && response.status === 404) return;
      if (!response.ok) throw new Error("Cloudinary could not return the advertisement images.");
      const result = await response.json() as { resources?: Resource[]; next_cursor?: string };
      for (const resource of result.resources || []) {
        if ((!resource.resource_type || resource.resource_type === "image") && resource.public_id && resource.secure_url) resources.set(resource.public_id, resource);
      }
      cursor = result.next_cursor;
    } while (cursor);
  }

  await collect(true);
  await collect(false);
  return [...resources.values()].map((resource) => ({ publicId: resource.public_id, secureUrl: resource.secure_url, createdAt: resource.created_at, format: resource.format })).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function deleteAdvertisementImage(publicId: string) {
  const config = cloudinaryConfig();
  if (!config) throw new Error("Cloudinary is not configured.");
  const advertisements = await listAdvertisementAssets();
  if (!advertisements.some((asset) => asset.publicId === publicId)) throw new Error("Flyer not found.");
  const url = new URL(`https://api.cloudinary.com/v1_1/${encodeURIComponent(config.cloudName)}/resources/image/upload`);
  url.searchParams.append("public_ids[]", publicId);
  const response = await fetch(url, { method: "DELETE", headers: { Authorization: cloudinaryAuth(config.apiKey, config.apiSecret) }, cache: "no-store" });
  const result = await response.json() as { deleted?: Record<string, string> };
  if (!response.ok || result.deleted?.[publicId] !== "deleted") throw new Error("Cloudinary could not delete this flyer.");
}

export async function uploadAdvertisementImage(file: File) {
  const config = cloudinaryConfig();
  if (!config) throw new Error("Cloudinary is not configured. Add its credentials to .env.local.");

  const timestamp = Math.floor(Date.now() / 1000).toString();
  const baseName = file.name.replace(/\.[^.]+$/, "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 55) || "flyer";
  const publicId = `${ADVERTISEMENT_FOLDER}/${baseName}-${randomUUID().slice(0, 8)}`;
  const paramsToSign = `asset_folder=${ADVERTISEMENT_FOLDER}&public_id=${publicId}&timestamp=${timestamp}`;
  const signature = createHash("sha1").update(`${paramsToSign}${config.apiSecret}`).digest("hex");
  const data = new FormData();
  data.set("file", file);
  data.set("asset_folder", ADVERTISEMENT_FOLDER);
  data.set("public_id", publicId);
  data.set("timestamp", timestamp);
  data.set("api_key", config.apiKey);
  data.set("signature", signature);
  const response = await fetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(config.cloudName)}/image/upload`, { method: "POST", body: data, cache: "no-store" });
  const result = await response.json() as { public_id?: string; secure_url?: string; created_at?: string; format?: string; error?: { message?: string } };
  if (!response.ok || !result.public_id || !result.secure_url) throw new Error(result.error?.message || "Cloudinary could not save this image.");
  return { publicId: result.public_id, secureUrl: result.secure_url, createdAt: result.created_at || new Date().toISOString(), format: result.format || "image" } satisfies AdvertisementAsset;
}

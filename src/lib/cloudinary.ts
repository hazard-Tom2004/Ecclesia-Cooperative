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
  const url = new URL(`https://api.cloudinary.com/v1_1/${encodeURIComponent(config.cloudName)}/resources/image`);
  url.searchParams.set("prefix", ADVERTISEMENT_FOLDER);
  url.searchParams.set("max_results", "500");
  const response = await fetch(url, { headers: { Authorization: cloudinaryAuth(config.apiKey, config.apiSecret) }, cache: "no-store" });
  if (!response.ok) throw new Error("Cloudinary could not return the advertisement images.");
  const result = await response.json() as { resources?: Array<{ public_id: string; secure_url: string; created_at: string; format: string }> };
  return (result.resources || []).filter((resource) => resource.public_id.startsWith(`${ADVERTISEMENT_FOLDER}/`)).map((resource) => ({ publicId: resource.public_id, secureUrl: resource.secure_url, createdAt: resource.created_at, format: resource.format }));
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

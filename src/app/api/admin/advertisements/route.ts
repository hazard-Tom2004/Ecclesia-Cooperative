import { NextResponse } from "next/server";
import { isAdminSessionValid, isSameOrigin } from "@/lib/admin-auth";
import { deleteAdvertisementImage, uploadAdvertisementImage } from "@/lib/cloudinary";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_IMAGE_SIZE = 10_000_000;
const MAX_REQUEST_SIZE = 11_000_000;

export async function DELETE(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ message: "Request rejected." }, { status: 403 });
  if (!isAdminSessionValid(request)) return NextResponse.json({ message: "Sign in to delete flyers." }, { status: 401 });
  let publicId: unknown;
  try {
    ({ publicId } = await request.json() as { publicId?: unknown });
  } catch {
    return NextResponse.json({ message: "Choose a flyer to delete." }, { status: 400 });
  }
  if (typeof publicId !== "string" || !publicId) return NextResponse.json({ message: "Choose a flyer to delete." }, { status: 400 });
  try {
    await deleteAdvertisementImage(publicId);
    return NextResponse.json({ deleted: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "The flyer could not be deleted.";
    return NextResponse.json({ message }, { status: message === "Flyer not found." ? 404 : 502 });
  }
}

function isAllowedImage(bytes: Buffer, type: string) {
  if (type === "image/jpeg") return bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (type === "image/png") return bytes.length >= 8 && bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  if (type === "image/webp") return bytes.length >= 12 && bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP";
  return false;
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ message: "Request rejected." }, { status: 403 });
  if (!isAdminSessionValid(request)) return NextResponse.json({ message: "Sign in to upload advertisement images." }, { status: 401 });
  const requestSize = Number(request.headers.get("content-length") || 0);
  if (requestSize > MAX_REQUEST_SIZE) return NextResponse.json({ message: "Each image must be 10 MB or smaller." }, { status: 413 });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ message: "Choose an image and try again." }, { status: 400 });
  }
  const file = form.get("file");
  if (!(file instanceof File) || !file.size) return NextResponse.json({ message: "Choose an image to upload." }, { status: 400 });
  if (file.size > MAX_IMAGE_SIZE) return NextResponse.json({ message: "Each image must be 10 MB or smaller." }, { status: 413 });
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) return NextResponse.json({ message: "Upload a JPEG, PNG or WebP image." }, { status: 400 });

  const bytes = Buffer.from(await file.arrayBuffer());
  if (!isAllowedImage(bytes, file.type)) return NextResponse.json({ message: "The selected file is not a valid JPEG, PNG or WebP image." }, { status: 400 });
  try {
    const advertisement = await uploadAdvertisementImage(file);
    return NextResponse.json({ advertisement }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "The image could not be uploaded.";
    const status = message.includes("not configured") ? 503 : 502;
    return NextResponse.json({ message }, { status });
  }
}

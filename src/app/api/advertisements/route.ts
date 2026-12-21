import { NextResponse } from "next/server";
import { listAdvertisementAssets } from "@/lib/cloudinary";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const advertisements = await listAdvertisementAssets();
    return NextResponse.json({ advertisements }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ message: "Could not load flyers." }, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
}

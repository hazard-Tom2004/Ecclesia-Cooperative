import { NextResponse } from "next/server";
import { isAdminSessionValid, isSameOrigin, setAdminCookie } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  return NextResponse.json({ authenticated: isAdminSessionValid(request) }, { headers: { "Cache-Control": "no-store" } });
}

export async function DELETE(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ message: "Request rejected." }, { status: 403 });
  return setAdminCookie(NextResponse.json({ authenticated: false }), null);
}

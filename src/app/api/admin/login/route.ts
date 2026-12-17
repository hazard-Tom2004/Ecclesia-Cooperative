import { NextResponse } from "next/server";
import { createAdminSession, credentialsAreValid, isSameOrigin, setAdminCookie } from "@/lib/admin-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const attempts = new Map<string, { count: number; since: number }>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 8;

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ message: "Request rejected." }, { status: 403 });
  if (Number(request.headers.get("content-length") || 0) > 4096) return NextResponse.json({ message: "The login request is too large." }, { status: 413 });
  if (!process.env.ADMIN_USERNAME || !process.env.ADMIN_PASSWORD || !process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_SESSION_SECRET.length < 32) {
    return NextResponse.json({ message: "Admin login is not configured. Set ADMIN_USERNAME, ADMIN_PASSWORD and a 32-character ADMIN_SESSION_SECRET in .env.local." }, { status: 503 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const current = attempts.get(ip);
  const now = Date.now();
  if (current && now - current.since < WINDOW_MS && current.count >= MAX_ATTEMPTS) {
    return NextResponse.json({ message: "Too many attempts. Wait 15 minutes and try again." }, { status: 429 });
  }

  let body: { username?: unknown; password?: unknown };
  try {
    body = await request.json() as typeof body;
  } catch {
    return NextResponse.json({ message: "Enter your admin username and password." }, { status: 400 });
  }
  const username = typeof body.username === "string" && body.username.length <= 200 ? body.username : "";
  const password = typeof body.password === "string" && body.password.length <= 512 ? body.password : "";
  if (!credentialsAreValid(username, password)) {
    if (!current || now - current.since >= WINDOW_MS) attempts.set(ip, { count: 1, since: now });
    else attempts.set(ip, { count: current.count + 1, since: current.since });
    return NextResponse.json({ message: "The username or password is incorrect." }, { status: 401 });
  }

  attempts.delete(ip);
  const session = createAdminSession();
  if (!session) return NextResponse.json({ message: "Admin session could not be created." }, { status: 503 });
  return setAdminCookie(NextResponse.json({ authenticated: true }), session);
}

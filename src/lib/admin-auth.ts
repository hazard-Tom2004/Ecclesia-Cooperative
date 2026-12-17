import { createHmac, timingSafeEqual } from "node:crypto";

export const ADMIN_COOKIE = "ecclesia_admin";
export const ADMIN_SESSION_SECONDS = 8 * 60 * 60;

function signature(expiresAt: string) {
  const username = process.env.ADMIN_USERNAME;
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!username || !secret || secret.length < 32) return null;
  return createHmac("sha256", secret).update(`${username}.${expiresAt}`).digest("base64url");
}

function constantTimeEqual(actual: string, expected: string) {
  const actualBuffer = Buffer.from(actual);
  const expectedBuffer = Buffer.from(expected);
  return actualBuffer.length === expectedBuffer.length && timingSafeEqual(actualBuffer, expectedBuffer);
}

export function credentialsAreValid(username: string, password: string) {
  const configuredUsername = process.env.ADMIN_USERNAME;
  const configuredPassword = process.env.ADMIN_PASSWORD;
  return !!configuredUsername && !!configuredPassword && constantTimeEqual(username, configuredUsername) && constantTimeEqual(password, configuredPassword);
}

export function createAdminSession() {
  const expiresAt = String(Date.now() + ADMIN_SESSION_SECONDS * 1000);
  const signed = signature(expiresAt);
  return signed ? `${expiresAt}.${signed}` : null;
}

export function isAdminSessionValid(request: Request) {
  const cookieHeader = request.headers.get("cookie") || "";
  const cookie = cookieHeader.split(";").map((entry) => entry.trim()).find((entry) => entry.startsWith(`${ADMIN_COOKIE}=`));
  if (!cookie) return false;
  const value = cookie.slice(ADMIN_COOKIE.length + 1);
  const [expiresAt, suppliedSignature, extra] = value.split(".");
  if (!expiresAt || !suppliedSignature || extra || !/^\d+$/.test(expiresAt) || Number(expiresAt) <= Date.now()) return false;
  const expectedSignature = signature(expiresAt);
  return !!expectedSignature && constantTimeEqual(suppliedSignature, expectedSignature);
}

export function setAdminCookie(response: Response, value: string | null) {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  const maxAge = value ? ADMIN_SESSION_SECONDS : 0;
  response.headers.append("Set-Cookie", `${ADMIN_COOKIE}=${value || ""}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secure}`);
  return response;
}

export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}

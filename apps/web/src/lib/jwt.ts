/**
 * JWT utilities — Edge-compatible (uses only jose).
 * This file is safe to import in middleware (Edge Runtime).
 */
import { SignJWT, jwtVerify } from "jose";

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || "dev-secret-change-in-production");
const JWT_ISSUER = "bookjobs.ai";
const JWT_EXPIRATION = "7d";

export interface JWTPayload {
  sub: string; // userId
  email: string;
  role: string;
  tenantId: string;
  membershipId: string;
}

export async function createToken(payload: JWTPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setIssuer(JWT_ISSUER)
    .setExpirationTime(JWT_EXPIRATION)
    .sign(JWT_SECRET);
}

export async function verifyToken(token: string): Promise<JWTPayload | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET, {
      issuer: JWT_ISSUER,
    });
    return payload as unknown as JWTPayload;
  } catch {
    return null;
  }
}

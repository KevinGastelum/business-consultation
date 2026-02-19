/**
 * Auth utilities — password hashing (NOT Edge-compatible, server-only).
 * For JWT functions, use ./jwt.ts (Edge-compatible).
 */
import bcrypt from "bcryptjs";

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

// Re-export JWT utilities for convenience in server code
export { createToken, verifyToken } from "./jwt";
export type { JWTPayload } from "./jwt";

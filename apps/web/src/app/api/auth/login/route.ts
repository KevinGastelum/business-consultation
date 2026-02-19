/**
 * POST /api/auth/login — authenticate user and set session cookie.
 */
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@bookjobs/db";
import { verifyPassword, createToken } from "@/lib/auth";
import { setSessionCookie } from "@/lib/session";

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
    }

    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
      include: {
        memberships: {
          include: { tenant: true },
          take: 1,
        },
      },
    });

    if (!user || !user.passwordHash) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    const valid = await verifyPassword(password, user.passwordHash);
    if (!valid) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    const membership = user.memberships[0];
    if (!membership) {
      return NextResponse.json({ error: "No active membership found" }, { status: 403 });
    }

    const token = await createToken({
      sub: user.id,
      email: user.email,
      role: membership.role,
      tenantId: membership.tenantId,
      membershipId: membership.id,
    });

    const response = NextResponse.json({
      user: { id: user.id, name: `${user.firstName} ${user.lastName}`, email: user.email },
      tenant: { id: membership.tenant.id, name: membership.tenant.name, slug: membership.tenant.slug },
      role: membership.role,
    });

    response.cookies.set(setSessionCookie(token));
    return response;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

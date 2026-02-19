/**
 * POST /api/auth/register — create user, membership, and set session cookie.
 */
import { NextRequest, NextResponse } from "next/server";
import { prisma, Role } from "@bookjobs/db";
import { hashPassword, createToken } from "@/lib/auth";
import { setSessionCookie } from "@/lib/session";

export async function POST(request: NextRequest) {
  try {
    const { name, email, password, tenantSlug } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: "Name, email, and password are required" }, { status: 400 });
    }

    if (password.length < 8) {
      return NextResponse.json({ error: "Password must be at least 8 characters" }, { status: 400 });
    }

    const existingUser = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
    if (existingUser) {
      return NextResponse.json({ error: "A user with this email already exists" }, { status: 409 });
    }

    // If tenantSlug provided, add to existing tenant; otherwise create personal tenant
    let tenantId: string;
    let role: Role = "CLIENT_OWNER";

    if (tenantSlug) {
      const tenant = await prisma.tenant.findUnique({ where: { slug: tenantSlug } });
      if (!tenant) {
        return NextResponse.json({ error: "Invalid tenant" }, { status: 404 });
      }
      tenantId = tenant.id;
      role = "CLIENT_MEMBER";
    } else {
      // Create a new client tenant
      const slug = email.toLowerCase().split("@")[0].replace(/[^a-z0-9]/g, "-") + "-" + Date.now().toString(36);
      const newTenant = await prisma.tenant.create({
        data: { name: `${name}'s Company`, slug },
      });
      tenantId = newTenant.id;
    }

    const passwordHash = await hashPassword(password);
    const [firstName, ...rest] = name.split(" ");
    const lastName = rest.join(" ") || "";
    const user = await prisma.user.create({
      data: { firstName, lastName, email: email.toLowerCase(), passwordHash },
    });

    const membership = await prisma.membership.create({
      data: { userId: user.id, tenantId, role },
    });

    const token = await createToken({
      sub: user.id,
      email: user.email,
      role,
      tenantId,
      membershipId: membership.id,
    });

    const response = NextResponse.json({
      user: { id: user.id, name: `${user.firstName} ${user.lastName}`, email: user.email },
      role,
    }, { status: 201 });

    response.cookies.set(setSessionCookie(token));
    return response;
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

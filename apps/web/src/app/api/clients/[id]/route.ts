import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/session";
import { prisma } from "@bookjobs/db";

type RouteParams = { params: Promise<{ id: string }> };

/**
 * GET /api/clients/:id — Client detail with profile, tickets, and stats.
 */
export async function GET(_req: NextRequest, { params }: RouteParams) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const isAdmin = ["ADMIN", "STAFF"].includes(session.role);
  if (!isAdmin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { id } = await params;

  const tenant = await prisma.tenant.findUnique({
    where: { id },
    include: {
      clientProfile: true,
      tickets: {
        include: {
          _count: { select: { tasks: true, comments: true } },
        },
        orderBy: { updatedAt: "desc" },
        take: 20,
      },
      _count: {
        select: { tickets: true, tasks: true, invoices: true },
      },
      memberships: {
        include: {
          user: { select: { id: true, firstName: true, lastName: true, email: true } },
        },
      },
    },
  });

  if (!tenant) return NextResponse.json({ error: "Not found" }, { status: 404 });

  return NextResponse.json(tenant);
}

/**
 * PATCH /api/clients/:id — Update client profile.
 */
export async function PATCH(req: NextRequest, { params }: RouteParams) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const isAdmin = ["ADMIN", "STAFF"].includes(session.role);
  if (!isAdmin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { id } = await params;
  const body = await req.json();

  const { goals, serviceAreas, websiteUrl, phoneNumber } = body;

  const profile = await prisma.clientProfile.update({
    where: { tenantId: id },
    data: {
      ...(goals !== undefined && { goals }),
      ...(serviceAreas !== undefined && { serviceAreas }),
      ...(websiteUrl !== undefined && { websiteUrl }),
      ...(phoneNumber !== undefined && { phoneNumber }),
    },
  });

  return NextResponse.json(profile);
}

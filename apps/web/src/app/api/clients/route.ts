import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";
import { prisma } from "@bookjobs/db";

/**
 * GET /api/clients — Admin only. Lists all client tenants with profiles.
 */
export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const isAdmin = ["ADMIN", "STAFF"].includes(session.role);
  if (!isAdmin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const clients = await prisma.tenant.findMany({
    where: {
      clientProfile: { isNot: null },
    },
    include: {
      clientProfile: true,
      _count: {
        select: {
          tickets: true,
          tasks: true,
        },
      },
      tickets: {
        where: { status: { in: ["OPEN", "IN_PROGRESS"] } },
        select: { id: true },
      },
    },
    orderBy: { name: "asc" },
  });

  // Transform to a cleaner shape
  const result = clients.map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
    niche: c.clientProfile?.niche || null,
    serviceAreas: c.clientProfile?.serviceAreas || [],
    website: c.clientProfile?.websiteUrl || null,
    phone: c.clientProfile?.phoneNumber || null,
    totalTickets: c._count.tickets,
    totalTasks: c._count.tasks,
    openTickets: c.tickets.length,
    createdAt: c.createdAt,
  }));

  return NextResponse.json(result);
}

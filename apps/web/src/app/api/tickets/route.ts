import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/session";
import { prisma } from "@bookjobs/db";

/**
 * GET /api/tickets — List tickets. Admin sees all, client sees own tenant.
 * Query params: status, category, priority, tenantId (admin only)
 */
export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = req.nextUrl;
  const status = searchParams.get("status");
  const category = searchParams.get("category");
  const priority = searchParams.get("priority");
  const filterTenantId = searchParams.get("tenantId");

  const isAdmin = ["ADMIN", "STAFF"].includes(session.role);

  const where: Record<string, unknown> = {};

  // Tenant scoping
  if (isAdmin && filterTenantId) {
    where.tenantId = filterTenantId;
  } else if (!isAdmin) {
    where.tenantId = session.tenantId;
  }

  if (status) where.status = status;
  if (category) where.category = category;
  if (priority) where.priority = priority;

  const tickets = await prisma.ticket.findMany({
    where,
    include: {
      tenant: { select: { name: true, slug: true } },
      tasks: { select: { id: true, status: true } },
      _count: { select: { comments: true } },
    },
    orderBy: { updatedAt: "desc" },
    take: 100,
  });

  return NextResponse.json(tickets);
}

/**
 * POST /api/tickets — Create a ticket.
 * Admin can specify tenantId; client auto-scoped.
 */
export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { title, description, category, priority, tenantId, pipelineStage } = body;

  if (!title || !category) {
    return NextResponse.json({ error: "title and category are required" }, { status: 400 });
  }

  const isAdmin = ["ADMIN", "STAFF"].includes(session.role);
  const resolvedTenantId = isAdmin && tenantId ? tenantId : session.tenantId;

  if (!resolvedTenantId) {
    return NextResponse.json({ error: "tenantId required" }, { status: 400 });
  }

  const ticket = await prisma.ticket.create({
    data: {
      tenantId: resolvedTenantId,
      title,
      description: description || null,
      category,
      priority: priority || "MEDIUM",
      pipelineStage: pipelineStage || null,
    },
    include: {
      tenant: { select: { name: true } },
    },
  });

  return NextResponse.json(ticket, { status: 201 });
}

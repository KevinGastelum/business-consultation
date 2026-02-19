import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/session";
import { prisma } from "@bookjobs/db";

/**
 * GET /api/tasks — List tasks. Admin sees all, client sees own tenant.
 */
export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = req.nextUrl;
  const status = searchParams.get("status");
  const ticketId = searchParams.get("ticketId");
  const filterTenantId = searchParams.get("tenantId");

  const isAdmin = ["ADMIN", "STAFF"].includes(session.role);
  const where: Record<string, unknown> = {};

  if (isAdmin && filterTenantId) {
    where.tenantId = filterTenantId;
  } else if (!isAdmin) {
    where.tenantId = session.tenantId;
  }
  if (status) where.status = status;
  if (ticketId) where.ticketId = ticketId;

  const tasks = await prisma.task.findMany({
    where,
    include: {
      assignee: { select: { id: true, firstName: true, lastName: true, email: true } },
      ticket: { select: { id: true, title: true } },
    },
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  return NextResponse.json(tasks);
}

/**
 * POST /api/tasks — Create a task.
 */
export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { title, description, priority, dueDate, ticketId, tenantId, assigneeId } = body;

  if (!title) {
    return NextResponse.json({ error: "title is required" }, { status: 400 });
  }

  const isAdmin = ["ADMIN", "STAFF"].includes(session.role);
  const resolvedTenantId = isAdmin && tenantId ? tenantId : session.tenantId;

  if (!resolvedTenantId) {
    return NextResponse.json({ error: "tenantId required" }, { status: 400 });
  }

  const task = await prisma.task.create({
    data: {
      tenantId: resolvedTenantId,
      title,
      description: description || null,
      priority: priority || "MEDIUM",
      dueDate: dueDate ? new Date(dueDate) : null,
      ticketId: ticketId || null,
      assigneeId: assigneeId || null,
      creatorId: session.sub,
    },
  });

  return NextResponse.json(task, { status: 201 });
}

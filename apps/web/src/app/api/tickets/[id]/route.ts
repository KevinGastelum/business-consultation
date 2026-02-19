import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/session";
import { prisma } from "@bookjobs/db";

type RouteParams = { params: Promise<{ id: string }> };

/**
 * GET /api/tickets/:id — Single ticket with tasks and comments.
 */
export async function GET(_req: NextRequest, { params }: RouteParams) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;

  const ticket = await prisma.ticket.findUnique({
    where: { id },
    include: {
      tenant: { select: { name: true, slug: true } },
      tasks: {
        include: {
          assignee: { select: { id: true, firstName: true, lastName: true, email: true } },
        },
        orderBy: { createdAt: "asc" },
      },
      comments: {
        include: {
          user: { select: { id: true, firstName: true, lastName: true, email: true } },
        },
        orderBy: { createdAt: "asc" },
      },
    },
  });

  if (!ticket) return NextResponse.json({ error: "Not found" }, { status: 404 });

  // Tenant check — clients can only see their own
  const isAdmin = ["ADMIN", "STAFF"].includes(session.role);
  if (!isAdmin && ticket.tenantId !== session.tenantId) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  return NextResponse.json(ticket);
}

/**
 * PATCH /api/tickets/:id — Update ticket fields.
 */
export async function PATCH(req: NextRequest, { params }: RouteParams) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await req.json();

  const allowedFields = ["title", "description", "category", "priority", "status", "pipelineStage"];
  const data: Record<string, unknown> = {};
  for (const key of allowedFields) {
    if (body[key] !== undefined) data[key] = body[key];
  }

  const ticket = await prisma.ticket.update({
    where: { id },
    data,
    include: { tenant: { select: { name: true } } },
  });

  return NextResponse.json(ticket);
}

/**
 * DELETE /api/tickets/:id — Delete ticket.
 */
export async function DELETE(_req: NextRequest, { params }: RouteParams) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const isAdmin = ["ADMIN", "STAFF"].includes(session.role);
  if (!isAdmin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { id } = await params;

  await prisma.ticket.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}

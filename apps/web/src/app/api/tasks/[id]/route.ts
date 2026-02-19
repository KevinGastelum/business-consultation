import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/session";
import { prisma } from "@bookjobs/db";

type RouteParams = { params: Promise<{ id: string }> };

/**
 * PATCH /api/tasks/:id — Update task fields.
 */
export async function PATCH(req: NextRequest, { params }: RouteParams) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await req.json();

  const allowedFields = ["title", "description", "status", "priority", "dueDate", "assigneeId"];
  const data: Record<string, unknown> = {};
  for (const key of allowedFields) {
    if (body[key] !== undefined) {
      data[key] = key === "dueDate" && body[key] ? new Date(body[key]) : body[key];
    }
  }

  const task = await prisma.task.update({ where: { id }, data });
  return NextResponse.json(task);
}

/**
 * DELETE /api/tasks/:id — Delete task.
 */
export async function DELETE(_req: NextRequest, { params }: RouteParams) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const isAdmin = ["ADMIN", "STAFF"].includes(session.role);
  if (!isAdmin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { id } = await params;
  await prisma.task.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}

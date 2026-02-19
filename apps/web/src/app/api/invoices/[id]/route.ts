
import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/session";
import { prisma, Role } from "@bookjobs/db";

type RouteParams = { params: Promise<{ id: string }> };

/**
 * GET /api/invoices/[id]
 * Fetch single invoice details.
 * Admin: Can access any.
 * Client: Can access only if tenant matches.
 */
export async function GET(req: NextRequest, { params }: RouteParams) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;

  try {
    const invoice = await prisma.manualInvoice.findUnique({
      where: { id },
      include: {
        tenant: { select: { id: true, name: true, slug: true } },
        payments: true,
      },
    });

    if (!invoice) return NextResponse.json({ error: "Not found" }, { status: 404 });

    const isAdmin = ["ADMIN", "STAFF"].includes(session.role);
    if (!isAdmin && invoice.tenantId !== session.tenantId) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    return NextResponse.json(invoice);
  } catch (error) {
    console.error("Error fetching invoice:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

/**
 * PATCH /api/invoices/[id]
 * Admin only: Update invoice fields (status, amount, description, etc.)
 */
export async function PATCH(req: NextRequest, { params }: RouteParams) {
  const session = await getSession();
  if (!session || !["ADMIN", "STAFF"].includes(session.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await params;

  try {
    const body = await req.json();
    const { amount, description, dueDate, status, paidAt } = body;

    const data: any = {};
    if (amount !== undefined) data.amount = Number(amount);
    if (description !== undefined) data.description = description;
    if (dueDate !== undefined) data.dueDate = dueDate ? new Date(dueDate) : null;
    if (status !== undefined) data.status = status;
    if (paidAt !== undefined) data.paidAt = paidAt ? new Date(paidAt) : null;

    const invoice = await prisma.manualInvoice.update({
      where: { id },
      data,
    });

    return NextResponse.json(invoice);
  } catch (error) {
    console.error("Error updating invoice:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

/**
 * DELETE /api/invoices/[id]
 * Admin only: Delete an invoice.
 */
export async function DELETE(req: NextRequest, { params }: RouteParams) {
  const session = await getSession();
  if (!session || !["ADMIN", "STAFF"].includes(session.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await params;

  try {
    await prisma.manualInvoice.delete({
      where: { id },
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting invoice:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

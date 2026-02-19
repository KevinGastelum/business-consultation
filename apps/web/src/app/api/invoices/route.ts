
import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/session";
import { prisma } from "@bookjobs/db";

/**
 * GET /api/invoices
 * Lists detailed invoices.
 * Admin: Can see all invoices, filter by tenantId, status.
 * Client: Can see only their own invoices.
 */
export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = req.nextUrl;
  const filterTenantId = searchParams.get("tenantId");
  const status = searchParams.get("status");

  const isAdmin = ["ADMIN", "STAFF"].includes(session.role);
  const where: any = {};

  if (isAdmin) {
    if (filterTenantId) where.tenantId = filterTenantId;
  } else {
    // Client strictly scoped to their tenant
    where.tenantId = session.tenantId;
  }

  if (status) where.status = status;

  try {
    const invoices = await prisma.manualInvoice.findMany({
      where,
      include: {
        tenant: { select: { id: true, name: true, slug: true } },
        payments: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(invoices);
  } catch (error) {
    console.error("Error fetching invoices:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

/**
 * POST /api/invoices
 * Admin only: Create a new manual invoice.
 */
export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session || !["ADMIN", "STAFF"].includes(session.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const body = await req.json();
    const { tenantId, amount, invoiceNumber, description, dueDate, status } = body;

    if (!tenantId || !amount || !invoiceNumber) {
      return NextResponse.json({ error: "Missing required fields (tenantId, amount, invoiceNumber)" }, { status: 400 });
    }

    const invoice = await prisma.manualInvoice.create({
      data: {
        tenantId,
        amount: Number(amount),
        invoiceNumber,
        description,
        dueDate: dueDate ? new Date(dueDate) : null, // If provided
        status: status || "DRAFT", // Default to DRAFT
      },
    });

    return NextResponse.json(invoice, { status: 201 });
  } catch (error) {
    console.error("Error creating invoice:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

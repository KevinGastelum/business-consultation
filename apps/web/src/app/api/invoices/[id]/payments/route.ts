
import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/session";
import { prisma } from "@bookjobs/db";

type RouteParams = { params: Promise<{ id: string }> };

export async function POST(req: NextRequest, { params }: RouteParams) {
  const session = await getSession();
  if (!session || !["ADMIN", "STAFF"].includes(session.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await params;
  
  try {
    const { amount, method, reference, date } = await req.json();

    if (!amount) {
      return NextResponse.json({ error: "Amount is required" }, { status: 400 });
    }

    const invoice = await prisma.manualInvoice.findUnique({
      where: { id },
    });

    if (!invoice) {
      return NextResponse.json({ error: "Invoice not found" }, { status: 404 });
    }

    // Create payment
    const payment = await prisma.manualPayment.create({
      data: {
        tenantId: invoice.tenantId,
        invoiceId: id,
        amount: Number(amount),
        method,
        reference,
        paidAt: date ? new Date(date) : new Date(),
      },
    });

    // Check if fully paid
    const payments = await prisma.manualPayment.findMany({ where: { invoiceId: id } });
    const totalPaid = payments.reduce((sum, p) => sum + p.amount, 0);

    if (totalPaid >= invoice.amount && invoice.status !== "PAID") {
      await prisma.manualInvoice.update({
        where: { id },
        data: { status: "PAID", paidAt: new Date() },
      });
    }

    return NextResponse.json(payment, { status: 201 });
  } catch (error) {
    console.error("Error creating payment:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

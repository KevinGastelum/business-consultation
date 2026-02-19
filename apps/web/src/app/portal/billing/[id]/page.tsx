
"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { StatusBadge } from "@/components/status-badge";

interface Payment {
  id: string;
  amount: number;
  method: string;
  reference: string;
  paidAt: string;
}

interface Invoice {
  id: string;
  invoiceNumber: string;
  amount: number;
  status: string;
  description: string;
  dueDate: string | null;
  createdAt: string;
  tenant: { id: string; name: string };
  payments: Payment[];
}

export default function ClientInvoiceDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchInvoice = useCallback(async () => {
    try {
      const res = await fetch(`/api/invoices/${id}`);
      if (res.ok) {
        setInvoice(await res.json());
      } else {
        router.push("/portal/billing");
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [id, router]);

  useEffect(() => {
    fetchInvoice();
  }, [fetchInvoice]);

  if (loading) return <div className="p-8 text-center text-text-tertiary">Loading details...</div>;
  if (!invoice) return <div className="p-8 text-center text-red-500">Invoice not found</div>;

  const totalPaid = invoice.payments.reduce((sum, p) => sum + p.amount, 0);
  const remaining = invoice.amount - totalPaid;

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <Link href="/portal/billing" className="text-sm text-text-tertiary hover:text-text-primary flex items-center gap-1">
          ← Back to Invoices
        </Link>
        <button
          onClick={() => window.print()}
          className="px-4 py-2 text-sm font-medium text-text-secondary border border-border rounded-lg hover:bg-surface-50 transition-colors"
        >
          Download / Print
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-xl bg-surface-0 border border-border p-6 shadow-sm">
            <div className="flex justify-between items-start mb-6 border-b border-border pb-6">
              <div>
                <h1 className="text-3xl font-bold text-text-primary">{invoice.invoiceNumber}</h1>
                <div className="mt-1">
                  <StatusBadge status={invoice.status} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 mb-8">
              <div>
                <p className="text-xs font-medium text-text-tertiary uppercase tracking-wider mb-1">Issue Date</p>
                <p className="text-text-primary">{new Date(invoice.createdAt).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-text-tertiary uppercase tracking-wider mb-1">Due Date</p>
                <p className="text-text-primary">{invoice.dueDate ? new Date(invoice.dueDate).toLocaleDateString() : "Due on Receipt"}</p>
              </div>
            </div>

            <div className="mb-8">
              <p className="text-xs font-medium text-text-tertiary uppercase tracking-wider mb-2">Description</p>
              <div className="p-4 bg-surface-50 rounded-lg border border-border text-text-secondary text-sm whitespace-pre-wrap font-mono">
                {invoice.description || "No description provided."}
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-text-secondary">Subtotal</span>
                <span className="text-text-primary font-medium">${(invoice.amount / 100).toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-xl font-bold mt-4 pt-4 border-t border-border">
                <span className="text-text-primary">Total</span>
                <span className="text-primary-600">${(invoice.amount / 100).toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-surface-0 border border-border p-6 shadow-sm">
            <h3 className="text-lg font-bold text-text-primary mb-4">Payment History</h3>
            {invoice.payments.length === 0 ? (
              <div className="text-center py-8 text-text-tertiary text-sm bg-surface-50 rounded-lg border border-dashed border-border">
                No payments recorded yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-text-secondary border-b border-border">
                      <th className="pb-2 font-medium pl-2">Date</th>
                      <th className="pb-2 font-medium">Method</th>
                      <th className="pb-2 font-medium">Reference</th>
                      <th className="pb-2 font-medium text-right pr-2">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoice.payments.map((p) => (
                      <tr key={p.id} className="border-b border-border last:border-0 hover:bg-surface-50">
                        <td className="py-3 pl-2 text-text-primary">{new Date(p.paidAt).toLocaleDateString()}</td>
                        <td className="py-3 text-text-secondary capitalize">{p.method}</td>
                        <td className="py-3 text-text-tertiary">{p.reference || "—"}</td>
                        <td className="py-3 pr-2 text-text-primary text-right font-medium text-green-600">
                          - ${(p.amount / 100).toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar stats */}
        <div className="space-y-6">
          <div className="rounded-xl bg-surface-0 border border-border p-6 shadow-sm sticky top-6">
            <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">Balance Details</h3>
            
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Total Amount</span>
                <span className="font-medium text-text-primary">${(invoice.amount / 100).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Amount Paid</span>
                <span className="font-medium text-green-600">- ${(totalPaid / 100).toFixed(2)}</span>
              </div>
              <div className="pt-3 border-t border-border flex justify-between text-base font-bold">
                <span className="text-text-primary">Balance Due</span>
                <span className={`${remaining > 0 ? "text-red-500" : "text-text-tertiary"}`}>
                  ${(remaining / 100).toFixed(2)}
                </span>
              </div>
            </div>

            {remaining > 0 ? (
               <div className="mt-6 p-4 bg-blue-50 text-blue-800 text-sm rounded-lg border border-blue-200">
                 <p className="font-medium mb-1">Payment Instructions</p>
                 <p>Please contact admin to settle this invoice.</p>
               </div>
            ) : (
              <div className="w-full mt-6 py-2 px-4 bg-green-50 text-green-700 font-medium rounded-lg text-center border border-green-200">
                Paid in Full ✅
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

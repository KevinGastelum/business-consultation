
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { StatusBadge } from "@/components/status-badge";

interface Invoice {
  id: string;
  invoiceNumber: string;
  amount: number;
  status: string;
  dueDate: string | null;
  createdAt: string;
}

export default function ClientBillingPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/invoices")
      .then((res) => res.json())
      .then((data) => {
        setInvoices(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch invoices", err);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold text-text-primary mb-6">Invoices</h1>
      
      {loading ? (
        <div className="text-center py-20 text-text-tertiary">Loading invoices...</div>
      ) : invoices.length === 0 ? (
        <div className="text-center py-20 bg-surface-0 rounded-xl border border-border">
          <p className="text-4xl mb-3">🧾</p>
          <p className="text-text-secondary font-medium">No invoices found</p>
          <p className="text-text-tertiary text-sm mt-1">You're all caught up!</p>
        </div>
      ) : (
        <div className="rounded-xl bg-surface-0 border border-border overflow-hidden shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-surface-50 text-left border-b border-border">
                <th className="px-6 py-4 font-medium text-text-secondary">Number</th>
                <th className="px-6 py-4 font-medium text-text-secondary">Date</th>
                <th className="px-6 py-4 font-medium text-text-secondary">Amount</th>
                <th className="px-6 py-4 font-medium text-text-secondary">Status</th>
                <th className="px-6 py-4 font-medium text-text-secondary">Due Date</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv.id} className="border-b border-border last:border-0 hover:bg-surface-50/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-text-primary">
                    <Link href={`/portal/billing/${inv.id}`} className="hover:text-primary-600 hover:underline">
                      {inv.invoiceNumber}
                    </Link>
                  </td>
                  <td className="px-6 py-4 text-text-secondary">{new Date(inv.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4 font-mono text-text-primary">
                    ${(inv.amount / 100).toFixed(2)}
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={inv.status} />
                  </td>
                  <td className="px-6 py-4 text-text-secondary">
                    {inv.dueDate ? new Date(inv.dueDate).toLocaleDateString() : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

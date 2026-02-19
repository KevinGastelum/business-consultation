
"use client";

import { useState, useEffect, useCallback } from "react";
import { CreateInvoiceModal } from "@/components/create-invoice-modal";
import { StatusBadge } from "@/components/status-badge";
import Link from "next/link"; // For linking to detail page

interface Invoice {
  id: string;
  invoiceNumber: string;
  amount: number; // cents
  status: string;
  dueDate: string | null;
  createdAt: string;
  tenant: {
    id: string;
    name: string;
    slug: string;
  };
}

export default function AdminInvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [clients, setClients] = useState<{ id: string; name: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [filterTenantId, setFilterTenantId] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

  const fetchInvoices = useCallback(async () => {
    const params = new URLSearchParams();
    if (filterTenantId) params.set("tenantId", filterTenantId);
    if (filterStatus) params.set("status", filterStatus);
    
    try {
      const res = await fetch(`/api/invoices?${params}`);
      if (res.ok) {
        const data = await res.json();
        setInvoices(data);
      }
    } catch (e) {
      console.error("Failed to fetch invoices", e);
    } finally {
      setLoading(false);
    }
  }, [filterTenantId, filterStatus]);

  useEffect(() => {
    fetchInvoices();
    // Fetch clients for filter & create modal
    fetch("/api/clients").then((r) => r.json()).then((data) =>
      setClients(data.map((c: any) => ({ id: c.id, name: c.name })))
    );
  }, [fetchInvoices]);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this invoice?")) return;
    try {
      await fetch(`/api/invoices/${id}`, { method: "DELETE" });
      setInvoices((prev) => prev.filter((inv) => inv.id !== id));
    } catch (e) {
      console.error("Failed to delete invoice", e);
    }
  };

  const handleCreate = () => {
    fetchInvoices();
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Invoices</h1>
          <p className="text-text-secondary text-sm mt-1">
            Manage billing and manual invoices across all clients.
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="px-4 py-2 text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-lg transition-colors flex items-center gap-2"
        >
          <span className="text-lg leading-none">+</span> New Invoice
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-6 bg-surface-0 p-4 rounded-xl border border-border shadow-sm">
        <select
          value={filterTenantId}
          onChange={(e) => setFilterTenantId(e.target.value)}
          className="rounded-lg border border-border bg-surface-50 px-3 py-2 text-sm text-text-primary focus:ring-2 focus:ring-primary-300 focus:outline-none"
        >
          <option value="">All Clients</option>
          {clients.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="rounded-lg border border-border bg-surface-50 px-3 py-2 text-sm text-text-primary focus:ring-2 focus:ring-primary-300 focus:outline-none"
        >
          <option value="">All Statuses</option>
          <option value="DRAFT">Draft</option>
          <option value="SENT">Sent</option>
          <option value="PAID">Paid</option>
          <option value="OVERDUE">Overdue</option>
        </select>

        <span className="text-sm text-text-tertiary ml-auto">
          Total: {invoices.length}
        </span>
      </div>

      {/* Table */}
      {loading ? (
        <div className="text-center text-text-tertiary py-20">Loading invoices...</div>
      ) : invoices.length === 0 ? (
        <div className="text-center py-20 bg-surface-0 rounded-xl border border-border">
          <p className="text-4xl mb-3">🧾</p>
          <p className="text-text-secondary font-medium">No invoices found</p>
          <p className="text-text-tertiary text-sm mt-1">Create a manual invoice to get started.</p>
        </div>
      ) : (
        <div className="rounded-xl bg-surface-0 border border-border overflow-hidden shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-surface-50 text-left border-b border-border">
                <th className="px-6 py-4 font-medium text-text-secondary">Number</th>
                <th className="px-6 py-4 font-medium text-text-secondary">Client</th>
                <th className="px-6 py-4 font-medium text-text-secondary">Amount</th>
                <th className="px-6 py-4 font-medium text-text-secondary">Status</th>
                <th className="px-6 py-4 font-medium text-text-secondary">Due Date</th>
                <th className="px-6 py-4 font-medium text-text-secondary text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv.id} className="border-b border-border last:border-0 hover:bg-surface-50/50 transition-colors group">
                  <td className="px-6 py-4 font-medium text-text-primary">
                    <Link href={`/admin/invoices/${inv.id}`} className="hover:text-primary-600 hover:underline">
                      {inv.invoiceNumber}
                    </Link>
                  </td>
                  <td className="px-6 py-4 text-text-secondary">{inv.tenant.name}</td>
                  <td className="px-6 py-4 font-mono text-text-primary">
                    ${(inv.amount / 100).toFixed(2)}
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={inv.status} />
                  </td>
                  <td className="px-6 py-4 text-text-secondary">
                    {inv.dueDate ? new Date(inv.dueDate).toLocaleDateString() : "—"}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleDelete(inv.id)}
                      className="text-text-tertiary hover:text-red-600 transition-colors opacity-0 group-hover:opacity-100"
                      title="Delete Invoice"
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <CreateInvoiceModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreated={handleCreate}
        clients={clients}
      />
    </div>
  );
}

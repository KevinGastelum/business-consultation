
"use client";

import { useState } from "react";

interface AddPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdded: () => void;
  invoiceId: string;
  remainingBalance: number; // in cents
}

export function AddPaymentModal({ isOpen, onClose, onAdded, invoiceId, remainingBalance }: AddPaymentModalProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [amount, setAmount] = useState((remainingBalance / 100).toFixed(2));
  const [method, setMethod] = useState("check");
  const [reference, setReference] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  if (!isOpen) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`/api/invoices/${invoiceId}/payments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: Math.round(parseFloat(amount) * 100),
          method,
          reference,
          date,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to add payment");
      }

      onAdded();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-surface-0 rounded-2xl border border-border shadow-2xl w-full max-w-md mx-4 animate-scale-in">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-lg font-bold text-text-primary">Record Payment</h2>
          <button onClick={onClose} className="text-text-tertiary hover:text-text-primary text-xl leading-none">&times;</button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && <div className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</div>}

          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">Amount ($)</label>
            <input
              type="number"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
              className="w-full rounded-lg border border-border bg-surface-50 px-3 py-2 text-sm text-text-primary focus:ring-2 focus:ring-primary-300 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">Payment Method</label>
            <select
              value={method}
              onChange={(e) => setMethod(e.target.value)}
              className="w-full rounded-lg border border-border bg-surface-50 px-3 py-2 text-sm text-text-primary focus:ring-2 focus:ring-primary-300 focus:outline-none"
            >
              <option value="check">Check</option>
              <option value="wire">Wire Transfer</option>
              <option value="cash">Cash</option>
              <option value="card">Credit Card (External)</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">Reference / Note</label>
            <input
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              placeholder="e.g., Check #1234"
              className="w-full rounded-lg border border-border bg-surface-50 px-3 py-2 text-sm text-text-primary focus:ring-2 focus:ring-primary-300 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">Date Paid</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              className="w-full rounded-lg border border-border bg-surface-50 px-3 py-2 text-sm text-text-primary focus:ring-2 focus:ring-primary-300 focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-text-secondary hover:text-text-primary rounded-lg border border-border hover:bg-surface-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-lg transition-colors disabled:opacity-50"
            >
              {loading ? "Record Payment" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect, useCallback } from "react";
import { StatusBadge, PriorityDot } from "@/components/status-badge";

interface Ticket {
  id: string;
  title: string;
  category: string;
  priority: string;
  status: string;
  createdAt: string;
}

const CATEGORIES = [
  { value: "WEBSITE", label: "🌐 Website" },
  { value: "SEO", label: "🔍 SEO" },
  { value: "AUTOMATION", label: "⚙️ Automation" },
  { value: "MAINTENANCE", label: "🔧 Maintenance" },
  { value: "CONTENT", label: "📝 Content" },
  { value: "OTHER", label: "📌 Other" },
];

const PRIORITIES = [
  { value: "LOW", label: "Low" },
  { value: "MEDIUM", label: "Medium" },
  { value: "HIGH", label: "High" },
  { value: "URGENT", label: "Urgent" },
];

export default function PortalRequestsPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchTickets = useCallback(async () => {
    const res = await fetch("/api/tickets");
    if (res.ok) setTickets(await res.json());
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess("");

    const form = new FormData(e.currentTarget);
    const payload = {
      title: form.get("title") as string,
      description: form.get("description") as string,
      category: form.get("category") as string,
      priority: form.get("priority") as string,
    };

    try {
      const res = await fetch("/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to submit request");
      }

      setSuccess("Request submitted successfully!");
      setShowForm(false);
      (e.target as HTMLFormElement).reset();
      fetchTickets();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Work Requests</h1>
          <p className="text-text-secondary text-sm mt-1">Submit and track your service requests.</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2 text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-lg transition-colors flex items-center gap-2"
        >
          {showForm ? "Cancel" : (
            <>
              <span className="text-lg leading-none">+</span> New Request
            </>
          )}
        </button>
      </div>

      {/* Success/Error */}
      {success && (
        <div className="mb-4 text-sm text-emerald-600 bg-emerald-50 rounded-lg px-4 py-3 border border-emerald-200">
          {success}
        </div>
      )}
      {error && (
        <div className="mb-4 text-sm text-red-600 bg-red-50 rounded-lg px-4 py-3 border border-red-200">
          {error}
        </div>
      )}

      {/* Submit Form */}
      {showForm && (
        <div className="rounded-xl bg-surface-0 border border-border p-6 mb-6 animate-scale-in">
          <h2 className="text-lg font-semibold text-text-primary mb-4">New Request</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">Title *</label>
              <input
                name="title"
                required
                placeholder="e.g., Update our website homepage"
                className="w-full rounded-lg border border-border bg-surface-50 px-3 py-2 text-sm text-text-primary focus:ring-2 focus:ring-primary-300 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">Description</label>
              <textarea
                name="description"
                rows={4}
                placeholder="Tell us what you need..."
                className="w-full rounded-lg border border-border bg-surface-50 px-3 py-2 text-sm text-text-primary focus:ring-2 focus:ring-primary-300 focus:outline-none resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">Category *</label>
                <select
                  name="category"
                  required
                  className="w-full rounded-lg border border-border bg-surface-50 px-3 py-2 text-sm text-text-primary focus:ring-2 focus:ring-primary-300 focus:outline-none"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>{c.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">Priority</label>
                <select
                  name="priority"
                  defaultValue="MEDIUM"
                  className="w-full rounded-lg border border-border bg-surface-50 px-3 py-2 text-sm text-text-primary focus:ring-2 focus:ring-primary-300 focus:outline-none"
                >
                  {PRIORITIES.map((p) => (
                    <option key={p.value} value={p.value}>{p.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2 text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-lg transition-colors disabled:opacity-50"
              >
                {submitting ? "Submitting..." : "Submit Request"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tickets List */}
      {loading ? (
        <div className="text-center text-text-tertiary py-20">Loading requests...</div>
      ) : tickets.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-4xl mb-3">📨</p>
          <p className="text-text-secondary font-medium">No requests yet</p>
          <p className="text-text-tertiary text-sm mt-1">Click &quot;New Request&quot; to submit your first one.</p>
        </div>
      ) : (
        <div className="rounded-xl bg-surface-0 border border-border overflow-hidden">
          <div className="divide-y divide-border">
            {tickets.map((t) => (
              <div key={t.id} className="flex items-center gap-4 px-5 py-4 hover:bg-surface-50 transition-colors">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-text-primary">{t.title}</p>
                  <p className="text-xs text-text-tertiary mt-0.5 capitalize">
                    {t.category.toLowerCase()} · {new Date(t.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <StatusBadge status={t.status} />
                <PriorityDot priority={t.priority} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

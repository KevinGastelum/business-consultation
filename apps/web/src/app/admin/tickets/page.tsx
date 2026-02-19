"use client";

import { useState, useEffect, useCallback } from "react";
import { KanbanBoard } from "@/components/kanban-board";
import { TicketCard } from "@/components/ticket-card";
import { StatusBadge, PriorityDot } from "@/components/status-badge";
import { CreateTicketModal } from "@/components/create-ticket-modal";

interface Ticket {
  id: string;
  title: string;
  category: string;
  priority: string;
  status: string;
  tenant?: { name: string; slug: string };
  tasks?: { id: string; status: string }[];
  _count?: { comments: number };
  updatedAt: string;
}

type ViewMode = "kanban" | "list";

export default function AdminTicketsPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [clients, setClients] = useState<{ id: string; name: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<ViewMode>("kanban");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState("");
  const [filterCategory, setFilterCategory] = useState("");

  const fetchTickets = useCallback(async () => {
    const params = new URLSearchParams();
    if (filterStatus) params.set("status", filterStatus);
    if (filterCategory) params.set("category", filterCategory);
    const res = await fetch(`/api/tickets?${params}`);
    if (res.ok) setTickets(await res.json());
    setLoading(false);
  }, [filterStatus, filterCategory]);

  useEffect(() => {
    fetchTickets();
    fetch("/api/clients").then((r) => r.json()).then((data) =>
      setClients(data.map((c: { id: string; name: string }) => ({ id: c.id, name: c.name })))
    );
  }, [fetchTickets]);

  async function handleStatusChange(ticketId: string, newStatus: string) {
    await fetch(`/api/tickets/${ticketId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    setTickets((prev) => prev.map((t) => (t.id === ticketId ? { ...t, status: newStatus } : t)));
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Tickets</h1>
          <p className="text-text-secondary text-sm mt-1">
            Manage all client work requests across tenants.
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="px-4 py-2 text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-lg transition-colors flex items-center gap-2"
        >
          <span className="text-lg leading-none">+</span> New Ticket
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        {/* View Toggle */}
        <div className="inline-flex rounded-lg border border-border bg-surface-50 p-0.5">
          <button
            onClick={() => setView("kanban")}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              view === "kanban" ? "bg-surface-0 shadow-sm text-text-primary" : "text-text-tertiary hover:text-text-primary"
            }`}
          >
            🗂️ Kanban
          </button>
          <button
            onClick={() => setView("list")}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              view === "list" ? "bg-surface-0 shadow-sm text-text-primary" : "text-text-tertiary hover:text-text-primary"
            }`}
          >
            📋 List
          </button>
        </div>

        {/* Filters */}
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="rounded-lg border border-border bg-surface-50 px-3 py-1.5 text-xs text-text-primary"
        >
          <option value="">All Statuses</option>
          <option value="OPEN">Open</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="IN_REVIEW">In Review</option>
          <option value="COMPLETED">Completed</option>
        </select>

        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="rounded-lg border border-border bg-surface-50 px-3 py-1.5 text-xs text-text-primary"
        >
          <option value="">All Categories</option>
          <option value="WEBSITE">Website</option>
          <option value="SEO">SEO</option>
          <option value="AUTOMATION">Automation</option>
          <option value="CONTENT">Content</option>
          <option value="MAINTENANCE">Maintenance</option>
          <option value="OTHER">Other</option>
        </select>

        <span className="text-xs text-text-tertiary ml-auto">
          {tickets.length} ticket{tickets.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Content */}
      {loading ? (
        <div className="text-center text-text-tertiary py-20">Loading tickets...</div>
      ) : tickets.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-4xl mb-3">🎫</p>
          <p className="text-text-secondary font-medium">No tickets yet</p>
          <p className="text-text-tertiary text-sm mt-1">Create your first ticket to get started.</p>
        </div>
      ) : view === "kanban" ? (
        <KanbanBoard tickets={tickets} onStatusChange={handleStatusChange} />
      ) : (
        /* List View */
        <div className="rounded-xl bg-surface-0 border border-border overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-surface-50 text-left">
                <th className="px-4 py-3 font-medium text-text-secondary">Title</th>
                <th className="px-4 py-3 font-medium text-text-secondary">Client</th>
                <th className="px-4 py-3 font-medium text-text-secondary">Status</th>
                <th className="px-4 py-3 font-medium text-text-secondary">Priority</th>
                <th className="px-4 py-3 font-medium text-text-secondary">Tasks</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((t) => (
                <tr key={t.id} className="border-t border-border hover:bg-surface-50/50 transition-colors">
                  <td className="px-4 py-3 font-medium text-text-primary">{t.title}</td>
                  <td className="px-4 py-3 text-text-secondary">{t.tenant?.name || "—"}</td>
                  <td className="px-4 py-3"><StatusBadge status={t.status} /></td>
                  <td className="px-4 py-3"><PriorityDot priority={t.priority} /></td>
                  <td className="px-4 py-3 text-text-tertiary">{t.tasks?.length || 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <CreateTicketModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreated={fetchTickets}
        clients={clients}
        isAdmin={true}
      />
    </div>
  );
}

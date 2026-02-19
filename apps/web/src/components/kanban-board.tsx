"use client";

import { useState, useCallback } from "react";
import { TicketCard } from "./ticket-card";

interface KanbanTicket {
  id: string;
  title: string;
  category: string;
  priority: string;
  status: string;
  tenant?: { name: string };
  tasks?: { id: string; status: string }[];
  _count?: { comments: number };
}

const COLUMNS = [
  { key: "OPEN", label: "Open", color: "border-blue-400" },
  { key: "IN_PROGRESS", label: "In Progress", color: "border-amber-400" },
  { key: "IN_REVIEW", label: "In Review", color: "border-indigo-400" },
  { key: "COMPLETED", label: "Completed", color: "border-emerald-400" },
];

interface KanbanBoardProps {
  tickets: KanbanTicket[];
  onStatusChange?: (ticketId: string, newStatus: string) => void;
}

export function KanbanBoard({ tickets, onStatusChange }: KanbanBoardProps) {
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragOverCol, setDragOverCol] = useState<string | null>(null);

  const handleDragStart = useCallback((ticketId: string) => {
    setDraggedId(ticketId);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent, columnKey: string) => {
    e.preventDefault();
    setDragOverCol(columnKey);
  }, []);

  const handleDragLeave = useCallback(() => {
    setDragOverCol(null);
  }, []);

  const handleDrop = useCallback(
    (columnKey: string) => {
      if (draggedId && onStatusChange) {
        onStatusChange(draggedId, columnKey);
      }
      setDraggedId(null);
      setDragOverCol(null);
    },
    [draggedId, onStatusChange]
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
      {COLUMNS.map((col) => {
        const columnTickets = tickets.filter((t) => t.status === col.key);
        const isOver = dragOverCol === col.key;

        return (
          <div
            key={col.key}
            className={`rounded-xl bg-surface-50 border-t-4 ${col.color} p-3 min-h-[400px] transition-all ${
              isOver ? "bg-primary-50/30 ring-2 ring-primary-200" : ""
            }`}
            onDragOver={(e) => handleDragOver(e, col.key)}
            onDragLeave={handleDragLeave}
            onDrop={() => handleDrop(col.key)}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-text-primary">{col.label}</h3>
              <span className="text-xs text-text-tertiary bg-surface-100 rounded-full px-2 py-0.5">
                {columnTickets.length}
              </span>
            </div>

            <div className="space-y-2">
              {columnTickets.map((ticket) => (
                <div
                  key={ticket.id}
                  draggable
                  onDragStart={() => handleDragStart(ticket.id)}
                  className={`transition-opacity ${draggedId === ticket.id ? "opacity-40" : ""}`}
                >
                  <TicketCard
                    id={ticket.id}
                    title={ticket.title}
                    category={ticket.category}
                    priority={ticket.priority}
                    status={ticket.status}
                    tenantName={ticket.tenant?.name}
                    taskCount={ticket.tasks?.length || 0}
                    commentCount={ticket._count?.comments || 0}
                  />
                </div>
              ))}

              {columnTickets.length === 0 && (
                <div className="text-center text-xs text-text-tertiary py-8 border-2 border-dashed border-border/50 rounded-lg">
                  No tickets
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

"use client";

import { StatusBadge, PriorityDot, CategoryIcon } from "./status-badge";
import Link from "next/link";

interface TicketCardProps {
  id: string;
  title: string;
  category: string;
  priority: string;
  status: string;
  tenantName?: string;
  taskCount?: number;
  commentCount?: number;
  updatedAt?: string;
  href?: string;
}

export function TicketCard({
  id,
  title,
  category,
  priority,
  status,
  tenantName,
  taskCount = 0,
  commentCount = 0,
  updatedAt,
  href,
}: TicketCardProps) {
  const card = (
    <div className="group rounded-xl bg-surface-0 border border-border p-4 hover:shadow-md hover:border-primary-200 transition-all cursor-pointer">
      <div className="flex items-start gap-3">
        <CategoryIcon category={category} />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-text-primary truncate group-hover:text-primary-600 transition-colors">
            {title}
          </p>
          {tenantName && (
            <p className="text-xs text-text-tertiary mt-0.5">{tenantName}</p>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/50">
        <div className="flex items-center gap-2">
          <StatusBadge status={status} />
          <PriorityDot priority={priority} />
        </div>
        <div className="flex items-center gap-3 text-xs text-text-tertiary">
          {taskCount > 0 && <span>📋 {taskCount}</span>}
          {commentCount > 0 && <span>💬 {commentCount}</span>}
        </div>
      </div>
    </div>
  );

  if (href) {
    return <Link href={href}>{card}</Link>;
  }
  return card;
}

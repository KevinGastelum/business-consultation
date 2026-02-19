"use client";

const statusStyles: Record<string, { bg: string; text: string; label: string }> = {
  OPEN: { bg: "bg-blue-50", text: "text-blue-700", label: "Open" },
  IN_PROGRESS: { bg: "bg-amber-50", text: "text-amber-700", label: "In Progress" },
  IN_REVIEW: { bg: "bg-indigo-50", text: "text-indigo-700", label: "In Review" },
  APPROVED: { bg: "bg-teal-50", text: "text-teal-700", label: "Approved" },
  COMPLETED: { bg: "bg-emerald-50", text: "text-emerald-700", label: "Completed" },
  CANCELLED: { bg: "bg-neutral-100", text: "text-neutral-500", label: "Cancelled" },
  DRAFT: { bg: "bg-gray-100", text: "text-gray-600", label: "Draft" },
  SENT: { bg: "bg-blue-50", text: "text-blue-700", label: "Sent" },
  PAID: { bg: "bg-emerald-50", text: "text-emerald-700", label: "Paid" },
  OVERDUE: { bg: "bg-red-50", text: "text-red-700", label: "Overdue" },
};

const priorityStyles: Record<string, { dot: string; label: string }> = {
  LOW: { dot: "bg-neutral-400", label: "Low" },
  MEDIUM: { dot: "bg-amber-400", label: "Medium" },
  HIGH: { dot: "bg-orange-500", label: "High" },
  URGENT: { dot: "bg-red-500", label: "Urgent" },
};

const categoryIcons: Record<string, string> = {
  WEBSITE: "🌐",
  SEO: "🔍",
  AUTOMATION: "⚙️",
  MAINTENANCE: "🔧",
  CONTENT: "📝",
  OTHER: "📌",
};

export function StatusBadge({ status }: { status: string }) {
  const s = statusStyles[status] || statusStyles.OPEN;
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${s.bg} ${s.text}`}>
      {s.label}
    </span>
  );
}

export function PriorityDot({ priority }: { priority: string }) {
  const p = priorityStyles[priority] || priorityStyles.MEDIUM;
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-text-secondary">
      <span className={`h-2 w-2 rounded-full ${p.dot}`} />
      {p.label}
    </span>
  );
}

export function CategoryIcon({ category }: { category: string }) {
  return <span className="text-base">{categoryIcons[category] || "📌"}</span>;
}

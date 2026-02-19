import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import { prisma } from "@bookjobs/db";

export default async function PortalDashboard() {
  const session = await getSession();
  if (!session) redirect("/login");

  const tenantId = session.tenantId;

  // Real stats for this tenant
  const [activeTickets, tasksInProgress, completedTickets, recentTickets] = await Promise.all([
    prisma.ticket.count({
      where: { tenantId, status: { in: ["OPEN", "IN_PROGRESS", "IN_REVIEW"] } },
    }),
    prisma.task.count({
      where: { tenantId, status: "IN_PROGRESS" },
    }),
    prisma.ticket.count({
      where: { tenantId, status: "COMPLETED" },
    }),
    prisma.ticket.findMany({
      where: { tenantId },
      include: { _count: { select: { tasks: true } } },
      orderBy: { updatedAt: "desc" },
      take: 5,
    }),
  ]);

  const statusBg: Record<string, string> = {
    OPEN: "bg-blue-50 text-blue-700",
    IN_PROGRESS: "bg-amber-50 text-amber-700",
    IN_REVIEW: "bg-indigo-50 text-indigo-700",
    COMPLETED: "bg-emerald-50 text-emerald-700",
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary">Dashboard</h1>
        <p className="text-text-secondary mt-1">Welcome back. Here&apos;s your account overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { label: "Active Tickets", value: String(activeTickets), icon: "🎫", color: "text-primary-700" },
          { label: "Tasks In Progress", value: String(tasksInProgress), icon: "⏳", color: "text-amber-700" },
          { label: "Completed", value: String(completedTickets), icon: "✅", color: "text-emerald-700" },
          {
            label: "Completion Rate",
            value: completedTickets + activeTickets > 0
              ? Math.round((completedTickets / (completedTickets + activeTickets)) * 100) + "%"
              : "—",
            icon: "📊",
            color: "text-indigo-700",
          },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl bg-surface-0 border border-border p-5">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-text-secondary">{stat.label}</p>
              <span className="text-xl">{stat.icon}</span>
            </div>
            <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Recent Tickets */}
      <div className="rounded-xl bg-surface-0 border border-border p-6">
        <h2 className="text-lg font-semibold text-text-primary mb-4">Recent Tickets</h2>
        {recentTickets.length === 0 ? (
          <p className="text-text-tertiary text-sm py-6 text-center">
            No tickets yet. Submit a work request to get started.
          </p>
        ) : (
          <div className="space-y-0">
            {recentTickets.map((ticket) => (
              <div key={ticket.id} className="flex items-center gap-4 py-3 border-b border-border last:border-0">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-text-primary truncate">{ticket.title}</p>
                  <p className="text-xs text-text-secondary capitalize">
                    {ticket.category.toLowerCase()} · {ticket._count.tasks} task{ticket._count.tasks !== 1 ? "s" : ""}
                  </p>
                </div>
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                  statusBg[ticket.status] || statusBg.OPEN
                }`}>
                  {ticket.status.replace(/_/g, " ")}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import { prisma } from "@bookjobs/db";
import Link from "next/link";

export default async function AdminDashboard() {
  const session = await getSession();
  if (!session) redirect("/login");

  // Pull real stats
  const [clientCount, openTickets, tasksDueToday, recentTickets, recentTasks] = await Promise.all([
    prisma.tenant.count({ where: { clientProfile: { isNot: null } } }),
    prisma.ticket.count({ where: { status: { in: ["OPEN", "IN_PROGRESS"] } } }),
    prisma.task.count({
      where: {
        status: { in: ["OPEN", "IN_PROGRESS"] },
        dueDate: {
          gte: new Date(new Date().setHours(0, 0, 0, 0)),
          lt: new Date(new Date().setHours(23, 59, 59, 999)),
        },
      },
    }),
    prisma.ticket.findMany({
      include: {
        tenant: { select: { name: true } },
        _count: { select: { tasks: true } },
      },
      orderBy: { updatedAt: "desc" },
      take: 5,
    }),
    prisma.task.findMany({
      include: {
        assignee: { select: { firstName: true, lastName: true } },
        ticket: { select: { title: true } },
      },
      where: { status: { in: ["OPEN", "IN_PROGRESS"] } },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
  ]);

  // Client overview with health
  const clients = await prisma.tenant.findMany({
    where: { clientProfile: { isNot: null } },
    include: {
      clientProfile: { select: { niche: true } },
      tickets: {
        where: { status: { in: ["OPEN", "IN_PROGRESS"] } },
        select: { id: true },
      },
    },
    orderBy: { name: "asc" },
  });

  const statusBg: Record<string, string> = {
    OPEN: "bg-blue-50 text-blue-700",
    IN_PROGRESS: "bg-amber-50 text-amber-700",
    IN_REVIEW: "bg-indigo-50 text-indigo-700",
    COMPLETED: "bg-emerald-50 text-emerald-700",
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary">Agency Dashboard</h1>
        <p className="text-text-secondary mt-1">Real-time overview of all operations.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { label: "Active Clients", value: String(clientCount), bg: "bg-primary-50", text: "text-primary-700", icon: "👥" },
          { label: "Open Tickets", value: String(openTickets), bg: "bg-accent-50", text: "text-accent-700", icon: "🎫" },
          { label: "Tasks Due Today", value: String(tasksDueToday), bg: "bg-warning/10", text: "text-warning", icon: "⏰" },
          { label: "Total Tasks", value: String(recentTasks.length) + "+", bg: "bg-success/10", text: "text-success", icon: "✅" },
        ].map((stat) => (
          <div key={stat.label} className={`rounded-xl ${stat.bg} border border-border p-5`}>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-text-secondary">{stat.label}</p>
              <span className="text-xl">{stat.icon}</span>
            </div>
            <p className={`text-3xl font-bold ${stat.text}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Client Health */}
        <div className="rounded-xl bg-surface-0 border border-border p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-text-primary">Client Health</h2>
            <Link href="/admin/clients" className="text-xs text-primary-600 hover:underline">
              View all →
            </Link>
          </div>
          <div className="space-y-3">
            {clients.map((client) => {
              const open = client.tickets.length;
              const health = open > 4 ? "🔴" : open > 2 ? "🟡" : "🟢";
              return (
                <Link
                  key={client.id}
                  href={`/admin/clients/${client.id}`}
                  className="flex items-center gap-4 py-3 border-b border-border last:border-0 hover:bg-surface-50 -mx-2 px-2 rounded-lg transition-colors"
                >
                  <span className="text-lg">{health}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-text-primary">{client.name}</p>
                    <p className="text-xs text-text-secondary capitalize">
                      {client.clientProfile?.niche?.toLowerCase().replace(/_/g, " ") || "General"}
                    </p>
                  </div>
                  <span className="text-xs text-text-tertiary">{open} open</span>
                </Link>
              );
            })}
            {clients.length === 0 && (
              <p className="text-text-tertiary text-sm py-4">No clients onboarded yet.</p>
            )}
          </div>
        </div>

        {/* Recent Tickets */}
        <div className="rounded-xl bg-surface-0 border border-border p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-text-primary">Recent Tickets</h2>
            <Link href="/admin/tickets" className="text-xs text-primary-600 hover:underline">
              View all →
            </Link>
          </div>
          <div className="space-y-3">
            {recentTickets.map((ticket) => (
              <div key={ticket.id} className="flex items-center gap-4 py-3 border-b border-border last:border-0">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-text-primary truncate">{ticket.title}</p>
                  <p className="text-xs text-text-secondary">{ticket.tenant?.name}</p>
                </div>
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${statusBg[ticket.status] || statusBg.OPEN}`}>
                  {ticket.status.replace(/_/g, " ")}
                </span>
              </div>
            ))}
            {recentTickets.length === 0 && (
              <p className="text-text-tertiary text-sm py-4">No tickets yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

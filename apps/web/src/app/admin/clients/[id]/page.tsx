import { getSession } from "@/lib/session";
import { redirect, notFound } from "next/navigation";
import { prisma } from "@bookjobs/db";
import Link from "next/link";
import { StatusBadge, PriorityDot } from "@/components/status-badge";

export default async function ClientDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getSession();
  if (!session) redirect("/login");

  const { id } = await params;

  const tenant = await prisma.tenant.findUnique({
    where: { id },
    include: {
      clientProfile: true,
      tickets: {
        include: { _count: { select: { tasks: true, comments: true } } },
        orderBy: { updatedAt: "desc" },
        take: 20,
      },
      _count: { select: { tickets: true, tasks: true } },
      memberships: {
        include: {
          user: { select: { id: true, firstName: true, lastName: true, email: true } },
        },
      },
    },
  });

  if (!tenant) notFound();

  const openTickets = tenant.tickets.filter((t) =>
    ["OPEN", "IN_PROGRESS", "IN_REVIEW"].includes(t.status)
  ).length;

  return (
    <div>
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-text-tertiary mb-6">
        <Link href="/admin/clients" className="hover:text-primary-600 transition-colors">
          Clients
        </Link>
        <span>/</span>
        <span className="text-text-primary font-medium">{tenant.name}</span>
      </div>

      {/* Header */}
      <div className="rounded-xl bg-surface-0 border border-border p-6 mb-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-text-primary">{tenant.name}</h1>
            <p className="text-text-secondary text-sm mt-1 capitalize">
              {tenant.clientProfile?.niche?.toLowerCase().replace(/_/g, " ") || "General"}
              {tenant.clientProfile?.websiteUrl && (
                <> · <a href={tenant.clientProfile.websiteUrl} target="_blank" className="text-primary-600 hover:underline">{tenant.clientProfile.websiteUrl}</a></>
              )}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
          <div className="bg-surface-50 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-text-primary">{tenant._count.tickets}</p>
            <p className="text-xs text-text-tertiary">Total Tickets</p>
          </div>
          <div className="bg-surface-50 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-amber-600">{openTickets}</p>
            <p className="text-xs text-text-tertiary">Open</p>
          </div>
          <div className="bg-surface-50 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-text-primary">{tenant._count.tasks}</p>
            <p className="text-xs text-text-tertiary">Total Tasks</p>
          </div>
          <div className="bg-surface-50 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-text-primary">{tenant.memberships.length}</p>
            <p className="text-xs text-text-tertiary">Team Members</p>
          </div>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tickets */}
        <div className="lg:col-span-2 rounded-xl bg-surface-0 border border-border p-6">
          <h2 className="text-lg font-semibold text-text-primary mb-4">Recent Tickets</h2>
          {tenant.tickets.length === 0 ? (
            <p className="text-text-tertiary text-sm py-4">No tickets yet.</p>
          ) : (
            <div className="space-y-2">
              {tenant.tickets.map((ticket) => (
                <div
                  key={ticket.id}
                  className="flex items-center gap-4 py-3 border-b border-border last:border-0"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-primary truncate">{ticket.title}</p>
                    <p className="text-xs text-text-tertiary capitalize">
                      {ticket.category.toLowerCase()} · {ticket._count.tasks} tasks · {ticket._count.comments} comments
                    </p>
                  </div>
                  <StatusBadge status={ticket.status} />
                  <PriorityDot priority={ticket.priority} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar: Team & Info */}
        <div className="space-y-6">
          {/* Team */}
          <div className="rounded-xl bg-surface-0 border border-border p-6">
            <h2 className="text-lg font-semibold text-text-primary mb-4">Team</h2>
            <div className="space-y-3">
              {tenant.memberships.map((m) => (
                <div key={m.id} className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center">
                    <span className="text-xs font-semibold text-primary-700">
                      {m.user.firstName?.[0]}{m.user.lastName?.[0]}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-primary truncate">
                      {m.user.firstName} {m.user.lastName}
                    </p>
                    <p className="text-xs text-text-tertiary capitalize">{m.role.toLowerCase()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Profile Info */}
          {tenant.clientProfile && (
            <div className="rounded-xl bg-surface-0 border border-border p-6">
              <h2 className="text-lg font-semibold text-text-primary mb-4">Profile</h2>
              <div className="space-y-3 text-sm">
                {tenant.clientProfile.phoneNumber && (
                  <div>
                    <p className="text-text-tertiary text-xs">Phone</p>
                    <p className="text-text-primary">{tenant.clientProfile.phoneNumber}</p>
                  </div>
                )}
                {tenant.clientProfile.serviceAreas && (tenant.clientProfile.serviceAreas as string[]).length > 0 && (
                  <div>
                    <p className="text-text-tertiary text-xs">Service Areas</p>
                    <p className="text-text-primary">{(tenant.clientProfile.serviceAreas as string[]).join(", ")}</p>
                  </div>
                )}
                {tenant.clientProfile.goals && (
                  <div>
                    <p className="text-text-tertiary text-xs">Goals</p>
                    <p className="text-text-primary">{tenant.clientProfile.goals}</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

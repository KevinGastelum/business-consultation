import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import { prisma } from "@bookjobs/db";
import Link from "next/link";

const nicheIcons: Record<string, string> = {
  HVAC: "❄️",
  PLUMBING: "🔧",
  ROOFING: "🏠",
  ELECTRICAL: "⚡",
  RESTORATION: "🔨",
};

export default async function AdminClientsPage() {
  const session = await getSession();
  if (!session) redirect("/login");

  const clients = await prisma.tenant.findMany({
    where: { clientProfile: { isNot: null } },
    include: {
      clientProfile: true,
      _count: { select: { tickets: true, tasks: true } },
      tickets: {
        where: { status: { in: ["OPEN", "IN_PROGRESS"] } },
        select: { id: true },
      },
    },
    orderBy: { name: "asc" },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Clients</h1>
          <p className="text-text-secondary text-sm mt-1">
            {clients.length} active client{clients.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {clients.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-4xl mb-3">👥</p>
          <p className="text-text-secondary font-medium">No clients yet</p>
          <p className="text-text-tertiary text-sm mt-1">Clients will appear here once onboarded.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {clients.map((client) => {
            const niche = client.clientProfile?.niche || "OTHER";
            const openTickets = client.tickets.length;
            const health = openTickets > 4 ? "🔴" : openTickets > 2 ? "🟡" : "🟢";

            return (
              <Link
                key={client.id}
                href={`/admin/clients/${client.id}`}
                className="group rounded-xl bg-surface-0 border border-border p-5 hover:shadow-md hover:border-primary-200 transition-all"
              >
                <div className="flex items-start gap-3 mb-4">
                  <span className="text-2xl">{nicheIcons[niche] || "📌"}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-base font-semibold text-text-primary group-hover:text-primary-600 transition-colors truncate">
                      {client.name}
                    </p>
                    <p className="text-xs text-text-tertiary capitalize">
                      {niche.toLowerCase().replace(/_/g, " ")}
                    </p>
                  </div>
                  <span className="text-lg" title={`Health: ${openTickets} open tickets`}>
                    {health}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="bg-surface-50 rounded-lg px-2 py-2">
                    <p className="text-lg font-bold text-text-primary">{client._count.tickets}</p>
                    <p className="text-[10px] text-text-tertiary uppercase tracking-wider">Tickets</p>
                  </div>
                  <div className="bg-surface-50 rounded-lg px-2 py-2">
                    <p className="text-lg font-bold text-text-primary">{client._count.tasks}</p>
                    <p className="text-[10px] text-text-tertiary uppercase tracking-wider">Tasks</p>
                  </div>
                  <div className="bg-surface-50 rounded-lg px-2 py-2">
                    <p className="text-lg font-bold text-amber-600">{openTickets}</p>
                    <p className="text-[10px] text-text-tertiary uppercase tracking-wider">Open</p>
                  </div>
                </div>

                {client.clientProfile?.serviceAreas && client.clientProfile.serviceAreas.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-border/50">
                    <p className="text-xs text-text-tertiary truncate">
                      📍 {(client.clientProfile.serviceAreas as string[]).slice(0, 3).join(", ")}
                    </p>
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

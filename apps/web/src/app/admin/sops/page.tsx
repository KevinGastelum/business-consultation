import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import { prisma } from "@bookjobs/db";

export default async function SOPsPage() {
  const session = await getSession();
  if (!session) redirect("/login");

  const checklists = await prisma.checklist.findMany({
    where: { isTemplate: true },
    include: {
      items: { orderBy: { sortOrder: "asc" } },
      _count: { select: { tasks: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  const nicheLabels: Record<string, string> = {
    HVAC: "❄️ HVAC",
    PLUMBING: "🔧 Plumbing",
    ROOFING: "🏠 Roofing",
    ELECTRICAL: "⚡ Electrical",
    RESTORATION: "🔨 Restoration",
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">SOP Templates</h1>
          <p className="text-text-secondary text-sm mt-1">
            Standardized checklists for each niche and task type.
          </p>
        </div>
      </div>

      {checklists.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-4xl mb-3">📋</p>
          <p className="text-text-secondary font-medium">No SOP templates yet</p>
          <p className="text-text-tertiary text-sm mt-1">
            SOP templates will be created when clients are onboarded with niche playbooks.
          </p>

          {/* Placeholder niche cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 max-w-3xl mx-auto text-left">
            {Object.entries(nicheLabels).map(([key, label]) => (
              <div key={key} className="rounded-xl bg-surface-0 border border-border p-4">
                <p className="text-sm font-semibold text-text-primary">{label}</p>
                <p className="text-xs text-text-tertiary mt-1">
                  Common SOPs: GBP Setup, Review Automation, Content Calendar, SEO Audit
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {checklists.map((checklist) => (
            <div
              key={checklist.id}
              className="rounded-xl bg-surface-0 border border-border p-5 hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-base font-semibold text-text-primary">{checklist.name}</p>
                  <p className="text-xs text-text-tertiary capitalize">
                    {checklist.niche ? nicheLabels[checklist.niche] || checklist.niche : "General"}
                  </p>
                </div>
                <span className="text-xs text-text-tertiary bg-surface-50 rounded-full px-2 py-0.5">
                  {checklist.items.length} items
                </span>
              </div>

              <div className="space-y-1.5">
                {checklist.items.slice(0, 5).map((item) => (
                  <div key={item.id} className="flex items-center gap-2">
                    <div className={`h-3.5 w-3.5 rounded border ${
                      item.isCompleted ? "bg-emerald-500 border-emerald-500" : "border-border"
                    } flex items-center justify-center`}>
                      {item.isCompleted && <span className="text-white text-[8px]">✓</span>}
                    </div>
                    <span className={`text-xs ${item.isCompleted ? "text-text-tertiary line-through" : "text-text-primary"}`}>
                      {item.label}
                    </span>
                  </div>
                ))}
                {checklist.items.length > 5 && (
                  <p className="text-xs text-text-tertiary pl-5">
                    +{checklist.items.length - 5} more items
                  </p>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-border/50 flex items-center justify-between">
                <span className="text-xs text-text-tertiary">
                  Used in {checklist._count.tasks} task{checklist._count.tasks !== 1 ? "s" : ""}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

import Link from "next/link";
import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";

const sidebarItems = [
  { label: "Dashboard", href: "/portal/dashboard", icon: "📊" },
  { label: "Requests", href: "/portal/requests", icon: "📋" },
  { label: "Assets", href: "/portal/assets", icon: "📁" },
  { label: "Approvals", href: "/portal/approvals", icon: "✅" },
  { label: "Reports", href: "/portal/reports", icon: "📈" },
  { label: "Billing", href: "/portal/billing", icon: "💳" },
];

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect("/login");

  return (
    <div className="min-h-screen flex bg-surface-50">
      {/* Sidebar */}
      <aside className="w-64 bg-surface-0 border-r border-border flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-border">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
              <span className="text-white text-xs font-black">BJ</span>
            </div>
            <span className="text-base font-bold text-text-primary">BookedJobs</span>
          </Link>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {sidebarItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-surface-100 transition-all"
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center">
              <span className="text-xs font-semibold text-primary-700">
                {session.email[0].toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text-primary truncate">{session.email}</p>
              <p className="text-xs text-text-tertiary">{session.role}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}

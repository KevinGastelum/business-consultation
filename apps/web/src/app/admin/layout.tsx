import Link from "next/link";
import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";

const sidebarItems = [
  { label: "Dashboard", href: "/admin/dashboard", icon: "📊" },
  { label: "Clients", href: "/admin/clients", icon: "👥" },
  { label: "Tickets", href: "/admin/tickets", icon: "🎫" },
  { label: "Invoices", href: "/admin/invoices", icon: "🧾" },
  { label: "SOPs", href: "/admin/sops", icon: "📋" },
  { label: "Automations", href: "/admin/automations", icon: "⚙️" },
  { label: "SEO", href: "/admin/seo", icon: "🔍" },
  { label: "Reports", href: "/admin/reports", icon: "📈" },
  { label: "Settings", href: "/admin/settings", icon: "⚡" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect("/login");
  if (!["ADMIN", "STAFF"].includes(session.role)) redirect("/portal/dashboard");

  return (
    <div className="min-h-screen flex bg-surface-950">
      {/* Dark Admin Sidebar */}
      <aside className="w-64 bg-surface-900 border-r border-surface-800 flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-surface-800">
          <Link href="/admin/dashboard" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center">
              <span className="text-white text-xs font-black">BJ</span>
            </div>
            <div>
              <span className="text-base font-bold text-text-on-dark">Admin</span>
              <span className="text-xs text-text-on-dark/40 ml-1">Panel</span>
            </div>
          </Link>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {sidebarItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-text-on-dark/60 hover:text-text-on-dark hover:bg-surface-800 transition-all"
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-surface-800">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-primary-500/20 flex items-center justify-center">
              <span className="text-xs font-semibold text-primary-300">
                {session.email[0].toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text-on-dark truncate">{session.email}</p>
              <p className="text-xs text-text-on-dark/40">{session.role}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-surface-50 rounded-tl-2xl">
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}

import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-surface-900 text-text-on-dark">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center">
                <span className="text-white text-sm font-black">BJ</span>
              </div>
              <span className="text-lg font-bold">BookedJobs</span>
            </div>
            <p className="text-sm text-text-on-dark/60 leading-relaxed">
              Growth systems built exclusively for home service companies.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">Services</h4>
            <ul className="space-y-2">
              {["HVAC", "Plumbing", "Roofing", "Electrical", "Restoration"].map((niche) => (
                <li key={niche}>
                  <Link href={`/niches/${niche.toLowerCase()}`} className="text-sm text-text-on-dark/60 hover:text-text-on-dark transition-colors">
                    {niche}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-2">
              {[
                { label: "Pricing", href: "/pricing" },
                { label: "Case Studies", href: "/case-studies" },
                { label: "Blog", href: "/blog" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-text-on-dark/60 hover:text-text-on-dark transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Client */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">Client Portal</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/login" className="text-sm text-text-on-dark/60 hover:text-text-on-dark transition-colors">
                  Log In
                </Link>
              </li>
              <li>
                <Link href="/portal/dashboard" className="text-sm text-text-on-dark/60 hover:text-text-on-dark transition-colors">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-text-on-dark/10">
          <p className="text-center text-sm text-text-on-dark/40">
            © {new Date().getFullYear()} BookedJobs. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

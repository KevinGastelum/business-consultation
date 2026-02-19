import Link from "next/link";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 glass border-b border-border/50">
      <nav className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
              <span className="text-white text-sm font-black">BJ</span>
            </div>
            <span className="text-lg font-bold text-text-primary">BookedJobs</span>
          </Link>

          {/* Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/niches/hvac" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">
              Services
            </Link>
            <Link href="/pricing" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">
              Pricing
            </Link>
            <Link href="/case-studies" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">
              Case Studies
            </Link>
            <Link href="/blog" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">
              Blog
            </Link>
            <Link href="/contact" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">
              Contact
            </Link>
          </div>

          {/* Auth */}
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">
              Log In
            </Link>
            <Link href="/contact" className="rounded-lg bg-primary-500 px-4 py-2 text-sm font-semibold text-text-on-primary hover:bg-primary-600 transition-all shadow-sm hover:shadow-md">
              Get Started
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}

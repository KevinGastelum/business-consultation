import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden py-24 sm:py-32 gradient-mesh">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center animate-in">
              <p className="text-sm font-semibold tracking-widest uppercase text-primary-500 mb-4">
                Built for Home Services
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-text-primary leading-tight">
                Get More Jobs.{" "}
                <span className="text-gradient">Booked Solid.</span>
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
                Our Booked-Jobs Systems deliver SEO, automations, and review
                engines purpose-built for HVAC, plumbing, roofing, electrical,
                and restoration companies.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="rounded-xl bg-primary-500 px-8 py-3.5 text-base font-semibold text-text-on-primary shadow-lg shadow-primary-500/25 hover:bg-primary-600 transition-all duration-200 hover:shadow-xl hover:shadow-primary-500/30 hover:-translate-y-0.5"
                >
                  Get Your Growth Plan
                </Link>
                <Link
                  href="/pricing"
                  className="rounded-xl bg-surface-100 px-8 py-3.5 text-base font-semibold text-text-primary border border-border hover:border-border-hover hover:bg-surface-200 transition-all duration-200"
                >
                  View Pricing
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Niches Section */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-primary">
                Tailored For Your Trade
              </h2>
              <p className="mt-4 text-lg text-text-secondary">
                Not generic marketing. Industry-specific growth systems with
                playbooks, automations, and SEO strategies built for your niche.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: "HVAC", slug: "hvac", icon: "❄️", desc: "Fill your schedule year-round with AC repair, furnace, and maintenance leads." },
                { name: "Plumbing", slug: "plumbing", icon: "🔧", desc: "Dominate emergency plumber and drain search results in your area." },
                { name: "Roofing", slug: "roofing", icon: "🏠", desc: "Capture storm-season surges and build steady year-round pipeline." },
                { name: "Electrical", slug: "electrical", icon: "⚡", desc: "Lead the charge with EV charger, panel upgrade, and service call leads." },
                { name: "Restoration", slug: "restoration", icon: "🛡️", desc: "Be first on scene for water, fire, and mold emergency leads." },
              ].map((niche) => (
                <Link
                  key={niche.slug}
                  href={`/niches/${niche.slug}`}
                  className="group relative rounded-2xl border border-border bg-surface-0 p-6 hover:shadow-lg hover:border-primary-200 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="text-4xl mb-4">{niche.icon}</div>
                  <h3 className="text-xl font-bold text-text-primary group-hover:text-primary-600 transition-colors">
                    {niche.name}
                  </h3>
                  <p className="mt-2 text-text-secondary text-sm leading-relaxed">
                    {niche.desc}
                  </p>
                  <span className="mt-4 inline-flex items-center text-sm font-medium text-primary-500 group-hover:text-primary-600 transition-colors">
                    Learn more →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 sm:py-28 bg-surface-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-primary">
                How the Booked-Jobs System Works
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { step: "01", title: "We Build Your System", desc: "Custom website, SEO foundation, automations, and review engine — all tailored to your trade and market." },
                { step: "02", title: "Leads Start Flowing", desc: "Your Booked-Jobs System ranks on Google, captures every call, and follows up automatically." },
                { step: "03", title: "You Stay Booked", desc: "Monthly optimization, fresh content, and data-driven adjustments keep your pipeline full." },
              ].map((item) => (
                <div key={item.step} className="relative">
                  <span className="text-7xl font-black text-primary-100">{item.step}</span>
                  <h3 className="mt-2 text-xl font-bold text-text-primary">{item.title}</h3>
                  <p className="mt-2 text-text-secondary leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-3xl px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-primary">
              Ready to Get <span className="text-gradient">Booked Solid</span>?
            </h2>
            <p className="mt-4 text-lg text-text-secondary">
              Book a free strategy call. We&apos;ll analyze your market, show you the gaps,
              and build a custom growth plan for your trade.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex rounded-xl bg-primary-500 px-8 py-3.5 text-base font-semibold text-text-on-primary shadow-lg shadow-primary-500/25 hover:bg-primary-600 transition-all duration-200 hover:shadow-xl hover:shadow-primary-500/30 hover:-translate-y-0.5"
            >
              Book a Free Strategy Call
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

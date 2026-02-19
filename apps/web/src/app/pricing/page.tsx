import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { PLAN_TIERS, SETUP_PACKAGES } from "@bookjobs/shared";

export const metadata = { title: "Pricing" };

export default function PricingPage() {
  const tiers = Object.values(PLAN_TIERS);

  return (
    <>
      <Navbar />
      <main className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-text-primary">
              Simple, Transparent Pricing
            </h1>
            <p className="mt-4 text-lg text-text-secondary">
              Choose the growth plan that fits your business stage. All plans include a dedicated account team.
            </p>
          </div>

          {/* Monthly Plans */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {tiers.map((tier, i) => (
              <div
                key={tier.slug}
                className={`relative rounded-2xl border p-8 ${
                  i === 1
                    ? "border-primary-500 bg-surface-0 shadow-xl shadow-primary-500/10 ring-1 ring-primary-500"
                    : "border-border bg-surface-0"
                }`}
              >
                {i === 1 && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary-500 px-4 py-1 text-xs font-semibold text-white">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-bold text-text-primary">{tier.name}</h3>
                <p className="text-sm text-text-secondary mt-1">{tier.tagline}</p>
                <div className="mt-6">
                  <span className="text-4xl font-extrabold text-text-primary">
                    ${(tier.priceMonthly / 100).toLocaleString()}
                  </span>
                  <span className="text-text-secondary">/mo</span>
                </div>
                <ul className="mt-8 space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-text-secondary">
                      <span className="text-success mt-0.5">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`mt-8 block w-full rounded-lg py-2.5 text-center text-sm font-semibold transition-all ${
                    i === 1
                      ? "bg-primary-500 text-white hover:bg-primary-600 shadow-sm"
                      : "bg-surface-100 text-text-primary border border-border hover:bg-surface-200"
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>

          {/* Setup Packages */}
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="text-3xl font-bold text-text-primary">One-Time Setup</h2>
            <p className="mt-3 text-text-secondary">
              Every client starts with a setup package to build your custom Booked-Jobs System.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.values(SETUP_PACKAGES).map((pkg) => (
              <div key={pkg.name} className="rounded-xl border border-border bg-surface-0 p-6 text-center">
                <h3 className="text-lg font-bold text-text-primary">{pkg.name}</h3>
                <p className="text-3xl font-extrabold text-text-primary mt-3">
                  ${(pkg.price / 100).toLocaleString()}
                </p>
                <p className="text-sm text-text-secondary mt-2">{pkg.description}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { allNicheTemplates } from "@bookjobs/shared";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";

const nicheSlugMap: Record<string, string> = {
  hvac: "HVAC",
  plumbing: "PLUMBING",
  roofing: "ROOFING",
  electrical: "ELECTRICAL",
  restoration: "RESTORATION",
};

export async function generateStaticParams() {
  return Object.keys(nicheSlugMap).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const nicheKey = nicheSlugMap[slug];
  const template = nicheKey ? allNicheTemplates[nicheKey] : null;
  if (!template) return {};
  return {
    title: `${template.displayName} Marketing`,
    description: template.description,
  };
}

export default async function NichePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const nicheKey = nicheSlugMap[slug];
  const template = nicheKey ? allNicheTemplates[nicheKey] : null;
  if (!template) notFound();

  const { landingPage } = template;

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative py-24 sm:py-32 gradient-mesh">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center animate-in">
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
                {landingPage.hero.headline}
              </h1>
              <p className="mt-6 text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
                {landingPage.hero.subheadline}
              </p>
              <Link
                href="/contact"
                className="mt-8 inline-flex rounded-xl bg-primary-500 px-8 py-3.5 text-base font-semibold text-text-on-primary shadow-lg shadow-primary-500/25 hover:bg-primary-600 transition-all"
              >
                {landingPage.hero.cta}
              </Link>
            </div>
          </div>
        </section>

        {/* Problems / Solutions */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-2xl font-bold text-text-primary mb-6">Sound Familiar?</h2>
                <ul className="space-y-4">
                  {landingPage.problems.map((p) => (
                    <li key={p} className="flex items-start gap-3">
                      <span className="text-danger mt-0.5">✗</span>
                      <span className="text-text-secondary">{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-text-primary mb-6">Here&apos;s What We Do</h2>
                <ul className="space-y-4">
                  {landingPage.solutions.map((s) => (
                    <li key={s} className="flex items-start gap-3">
                      <span className="text-success mt-0.5">✓</span>
                      <span className="text-text-secondary">{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Proof Points */}
        <section className="py-16 bg-surface-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {landingPage.proofPoints.map((pp) => (
                <div key={pp} className="text-center p-6">
                  <p className="text-lg font-semibold text-text-primary">{pp}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-text-primary text-center mb-12">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {landingPage.faq.map((item) => (
                <div key={item.q} className="rounded-xl border border-border bg-surface-0 p-6">
                  <h3 className="text-base font-semibold text-text-primary">{item.q}</h3>
                  <p className="mt-2 text-sm text-text-secondary leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-surface-50">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <h2 className="text-3xl font-bold text-text-primary">
              Ready to Grow Your {template.displayName} Business?
            </h2>
            <Link
              href="/contact"
              className="mt-8 inline-flex rounded-xl bg-primary-500 px-8 py-3.5 text-base font-semibold text-text-on-primary shadow-lg hover:bg-primary-600 transition-all"
            >
              Get Your Free Growth Plan
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

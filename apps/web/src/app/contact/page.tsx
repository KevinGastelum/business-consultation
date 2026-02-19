import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-text-primary">
              Let&apos;s Talk Growth
            </h1>
            <p className="mt-4 text-lg text-text-secondary">
              Book a free strategy call or drop us a message. We&apos;ll analyze your market and build a custom plan.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface-0 p-8 shadow-lg">
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-text-primary mb-1.5">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    className="w-full rounded-lg border border-border bg-surface-50 px-4 py-2.5 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                    placeholder="John Smith"
                  />
                </div>
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-text-primary mb-1.5">
                    Company
                  </label>
                  <input
                    id="company"
                    type="text"
                    className="w-full rounded-lg border border-border bg-surface-50 px-4 py-2.5 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                    placeholder="Smith HVAC"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-text-primary mb-1.5">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  className="w-full rounded-lg border border-border bg-surface-50 px-4 py-2.5 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                  placeholder="john@smithhvac.com"
                />
              </div>
              <div>
                <label htmlFor="niche" className="block text-sm font-medium text-text-primary mb-1.5">
                  Trade
                </label>
                <select
                  id="niche"
                  className="w-full rounded-lg border border-border bg-surface-50 px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                >
                  <option value="">Select your trade</option>
                  <option value="hvac">HVAC</option>
                  <option value="plumbing">Plumbing</option>
                  <option value="roofing">Roofing</option>
                  <option value="electrical">Electrical</option>
                  <option value="restoration">Restoration</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-text-primary mb-1.5">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full rounded-lg border border-border bg-surface-50 px-4 py-2.5 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-ring transition-all resize-none"
                  placeholder="Tell us about your business and goals..."
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-primary-500 py-3 text-base font-semibold text-text-on-primary hover:bg-primary-600 transition-all shadow-sm hover:shadow-md"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

import type { NicheTemplate } from "./types";

export const plumbingTemplate: NicheTemplate = {
  niche: "PLUMBING",
  displayName: "Plumbing",
  description: "Residential and commercial plumbing services",
  landingPage: {
    hero: {
      headline: "Become The Go-To Plumber in Your City — Booked Solid",
      subheadline: "Our Booked-Jobs System drives emergency and scheduled plumbing leads with SEO, automations, and a 5-star review engine built for plumbers.",
      cta: "Get Your Growth Plan",
    },
    problems: [
      "Emergency calls go to whoever shows up first on Google — and it's not you",
      "You're relying on word-of-mouth alone and growth has plateaued",
      "Missed calls on weekends and evenings are costing you thousands",
      "Your website looks outdated and doesn't generate any leads",
      "You can't compete with the big franchise brands on advertising spend",
    ],
    solutions: [
      "Emergency-focused SEO pages that rank for 'plumber near me' searches",
      "24/7 missed-call text-back so weekend leads don't go to competitors",
      "Automated follow-up sequences for estimates and quotes",
      "Review campaigns that rapidly build social proof",
      "Conversion-optimized website designed specifically for plumbing companies",
    ],
    proofPoints: [
      "Average 2.8x increase in emergency call volume within 60 days",
      "92% of missed calls recovered through text-back automation",
      "Clients average 47 new Google reviews in first 6 months",
    ],
    faq: [
      { q: "I'm a small operation — is this for me?", a: "Absolutely. Our system scales from solo plumbers to multi-truck operations. We tailor the strategy to your capacity." },
      { q: "How do you handle emergency vs. scheduled work?", a: "We create separate marketing funnels for each. Emergency SEO pages drive urgent calls, while maintenance pages build your recurring revenue." },
      { q: "What areas do you cover?", a: "We build city-specific landing pages for every area you serve, ensuring you show up in local searches across your service territory." },
      { q: "Can I keep my current phone number?", a: "Yes! We integrate with your existing phone system and add call tracking on top." },
    ],
  },
  seoPages: [
    "emergency-plumber-[city]", "drain-cleaning-[city]", "water-heater-repair-[city]",
    "water-heater-installation-[city]", "sewer-line-repair-[city]",
    "leak-detection-[city]", "toilet-repair-[city]",
    "faucet-repair-[city]", "gas-line-repair-[city]",
    "commercial-plumbing-[city]", "sump-pump-repair-[city]",
    "pipe-repair-[city]",
  ],
  keywordClusters: [
    { cluster: "Emergency Plumbing", keywords: ["emergency plumber near me", "24 hour plumber", "plumber near me now", "burst pipe repair", "emergency pipe repair"] },
    { cluster: "Drain Services", keywords: ["drain cleaning near me", "clogged drain", "sewer line cleaning", "drain snake service", "hydro jetting"] },
    { cluster: "Water Heater", keywords: ["water heater repair", "water heater installation", "tankless water heater", "water heater replacement cost", "hot water heater near me"] },
    { cluster: "General Plumbing", keywords: ["plumber near me", "plumbing repair", "residential plumber", "licensed plumber", "plumbing service"] },
  ],
  automationTemplates: [
    {
      name: "Missed Call Text-Back",
      trigger: "missed_call",
      actions: [
        { type: "send_sms", channel: "sms", template: "Hi! Thanks for calling {{company_name}}. We missed your call — do you have a plumbing emergency? Reply here and we'll get back to you ASAP.", fallback: "Thanks for contacting {{company_name}}! We'll get back to you about your plumbing needs as soon as possible. Reply to this email to describe the issue." },
      ],
    },
    {
      name: "Estimate Follow-Up",
      trigger: "estimate_sent",
      actions: [
        { type: "wait", channel: "system", template: "Wait 24 hours" },
        { type: "send_email", channel: "email", template: "Hi {{first_name}}, checking in on the plumbing estimate we sent. Any questions about the work or pricing? Happy to clarify anything." },
        { type: "wait", channel: "system", template: "Wait 3 days" },
        { type: "send_sms", channel: "sms", template: "Hi {{first_name}}, this is {{company_name}}. Any questions about your plumbing estimate? We'd love to get you on the schedule.", fallback: "Final follow-up on your plumbing estimate from {{company_name}}. Ready to schedule? Reply or call us at {{phone}}." },
      ],
    },
    {
      name: "Review Request",
      trigger: "job_completed",
      actions: [
        { type: "wait", channel: "system", template: "Wait 1 hour" },
        { type: "send_sms", channel: "sms", template: "Hi {{first_name}}! Thanks for choosing {{company_name}}. We'd be grateful for a quick review: {{review_link}}", fallback: "Thank you for choosing {{company_name}}! We'd appreciate your feedback: {{review_link}}" },
      ],
    },
  ],
  pipelineStages: ["New Lead", "Contacted", "Estimate Sent", "Follow Up", "Job Scheduled", "In Progress", "Completed", "Review Requested", "Closed Won", "Closed Lost"],
  monthlyChecklist: [
    "Review and respond to all Google reviews",
    "Update Google Business Profile with new photos/posts",
    "Check website speed and Core Web Vitals",
    "Publish 1 SEO blog post",
    "Review emergency call volume and response times",
    "Check automation sequences for errors",
    "Follow up on stale estimates",
    "Send monthly performance report to client",
    "Audit local citations for NAP consistency",
    "Review competitor activity and rankings",
  ],
};

import type { NicheTemplate } from "./types";

export const electricalTemplate: NicheTemplate = {
  niche: "ELECTRICAL",
  displayName: "Electrical",
  description: "Residential and commercial electrical services",
  landingPage: {
    hero: {
      headline: "Power Up Your Electrical Business — Fully Booked Year-Round",
      subheadline: "Our Booked-Jobs System generates consistent electrical leads with SEO, automations, and reviews that position you as the trusted local electrician.",
      cta: "Start Growing Today",
    },
    problems: [
      "Homeowners default to 'electrician near me' on Google — and you're buried on page 2",
      "New construction slows down but you need to keep your team busy",
      "Emergency electrical calls go to whoever answers the phone first",
      "You're losing repeat business because you don't stay top of mind",
      "DIY electrical videos are cutting into your residential revenue",
    ],
    solutions: [
      "Service-specific SEO pages that rank for high-intent local electrical searches",
      "Residential services marketing that drives steady non-construction revenue",
      "Instant missed-call text-back for emergency electrical leads",
      "Automated seasonal campaigns (panel upgrades, EV charger installations, generator prep)",
      "Review automation that builds your reputation as the expert",
    ],
    proofPoints: [
      "Average 2.5x increase in residential service calls within 90 days",
      "EV charger installation leads up 340% year-over-year for our clients",
      "Average client goes from 23 to 89 Google reviews in 6 months",
    ],
    faq: [
      { q: "I'm mainly a commercial electrician — can you help?", a: "Yes. We create targeted campaigns for both commercial and residential. Many of our clients expand into residential services they weren't capturing before." },
      { q: "How do you handle EV charger marketing?", a: "EV charger installation is one of the fastest-growing electrical services. We build dedicated pages and campaigns specifically for EV charger leads." },
      { q: "Do you handle licensing compliance in marketing?", a: "Absolutely. All content is created to highlight your licensing, certifications, and compliance — building trust with homeowners." },
      { q: "What about generator installation leads?", a: "We create seasonal campaigns around power outage seasons and storm prep that drive generator installation leads." },
    ],
  },
  seoPages: [
    "electrician-[city]", "electrical-repair-[city]", "panel-upgrade-[city]",
    "ev-charger-installation-[city]", "generator-installation-[city]",
    "ceiling-fan-installation-[city]", "outlet-repair-[city]",
    "wiring-repair-[city]", "commercial-electrician-[city]",
    "emergency-electrician-[city]", "lighting-installation-[city]",
    "electrical-inspection-[city]",
  ],
  keywordClusters: [
    { cluster: "General Electrical", keywords: ["electrician near me", "electrical repair", "licensed electrician", "electrical service", "residential electrician"] },
    { cluster: "Panel & Wiring", keywords: ["panel upgrade", "electrical panel replacement", "rewire house", "circuit breaker replacement", "200 amp panel upgrade cost"] },
    { cluster: "EV & Modern", keywords: ["ev charger installation", "tesla charger installation", "electric car charger", "ev charging station", "level 2 charger installation"] },
    { cluster: "Emergency", keywords: ["emergency electrician", "power outage", "electrical emergency", "no power in house", "24 hour electrician"] },
  ],
  automationTemplates: [
    {
      name: "Missed Call Text-Back",
      trigger: "missed_call",
      actions: [
        { type: "send_sms", channel: "sms", template: "Hi! Thanks for calling {{company_name}}. We missed your call — do you have an electrical issue we can help with? Reply here.", fallback: "Thanks for contacting {{company_name}}! Tell us about your electrical needs and we'll get back to you ASAP." },
      ],
    },
    {
      name: "Estimate Follow-Up",
      trigger: "estimate_sent",
      actions: [
        { type: "wait", channel: "system", template: "Wait 24 hours" },
        { type: "send_email", channel: "email", template: "Hi {{first_name}}, following up on your electrical estimate. Questions about the work, timeline, or how we ensure code compliance? Happy to clarify." },
        { type: "wait", channel: "system", template: "Wait 4 days" },
        { type: "send_sms", channel: "sms", template: "Hi {{first_name}}, this is {{company_name}}. Any questions about your electrical estimate? We have availability this week.", fallback: "Following up on your electrical estimate — ready to schedule? Reply or call us at {{phone}}." },
      ],
    },
    {
      name: "Review Request",
      trigger: "job_completed",
      actions: [
        { type: "wait", channel: "system", template: "Wait 2 hours" },
        { type: "send_sms", channel: "sms", template: "Hi {{first_name}}! Thanks for trusting {{company_name}} with your electrical work. A review would help others find reliable electricians: {{review_link}}", fallback: "Your feedback helps us and other homeowners. Leave a review for {{company_name}}: {{review_link}}" },
      ],
    },
  ],
  pipelineStages: ["New Lead", "Contacted", "Estimate Sent", "Follow Up", "Job Scheduled", "In Progress", "Inspection Complete", "Completed", "Review Requested", "Closed Won", "Closed Lost"],
  monthlyChecklist: [
    "Review and respond to all Google reviews",
    "Update Google Business Profile with job photos",
    "Check website speed and Core Web Vitals",
    "Publish 1 SEO blog post (seasonal electrical tips)",
    "Review lead sources and cost per lead",
    "Check automation sequences for errors",
    "Follow up on open estimates",
    "Send monthly performance report to client",
    "Audit local citations for NAP consistency",
    "Review EV charger and emerging service opportunities",
  ],
};

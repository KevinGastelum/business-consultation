import type { NicheTemplate } from "./types";

export const hvacTemplate: NicheTemplate = {
  niche: "HVAC",
  displayName: "HVAC",
  description: "Heating, ventilation, and air conditioning services",
  landingPage: {
    hero: {
      headline: "Fill Your HVAC Schedule With Qualified Leads — Every Month",
      subheadline: "Our Booked-Jobs System builds the digital presence, automations, and review engine that turns your HVAC company into the #1 call in your market.",
      cta: "See How It Works",
    },
    problems: [
      "Your phone only rings when the weather is extreme — feast or famine cycles",
      "Competitors with worse service outrank you on Google",
      "Missed calls are turning into your competitor's revenue",
      "You're spending on ads but can't track what's actually working",
      "Maintenance agreement renewals fall through the cracks",
    ],
    solutions: [
      "SEO-optimized service pages that rank for high-intent local searches",
      "Missed-call text-back so no lead goes unanswered",
      "Automated maintenance agreement renewal reminders",
      "Review request sequences that build your 5-star reputation",
      "Monthly reporting dashboard showing exactly what's working",
    ],
    proofPoints: [
      "Average 3.2x increase in monthly qualified leads within 90 days",
      "87% of leads contacted within 60 seconds via automation",
      "Average 4.8-star Google rating after 6 months with review automation",
    ],
    faq: [
      { q: "How long until I see results?", a: "Most HVAC clients see increased lead volume within 30-60 days. Full SEO impact typically shows within 90-120 days." },
      { q: "Do I need to change my existing website?", a: "We build you a new, conversion-optimized website or optimize your existing one — whichever makes more sense for your situation." },
      { q: "What if I already have a marketing agency?", a: "We specialize exclusively in home services. Our systems are built specifically for HVAC companies, not generic businesses." },
      { q: "How do the automations work?", a: "When a customer calls and you miss it, they instantly get a text. When an estimate is sent, follow-ups go out automatically. It's all handled for you." },
    ],
  },
  seoPages: [
    "ac-repair-[city]", "ac-installation-[city]", "furnace-repair-[city]",
    "furnace-installation-[city]", "heat-pump-services-[city]",
    "ductwork-repair-[city]", "hvac-maintenance-[city]",
    "emergency-hvac-repair-[city]", "commercial-hvac-[city]",
    "indoor-air-quality-[city]", "thermostat-installation-[city]",
    "hvac-tune-up-[city]",
  ],
  keywordClusters: [
    { cluster: "AC Repair", keywords: ["ac repair near me", "air conditioning repair", "ac not cooling", "ac unit repair cost", "emergency ac repair"] },
    { cluster: "Furnace Services", keywords: ["furnace repair near me", "furnace installation cost", "furnace not working", "gas furnace repair", "furnace replacement"] },
    { cluster: "HVAC Maintenance", keywords: ["hvac tune up", "hvac maintenance plan", "ac maintenance", "furnace maintenance", "hvac service near me"] },
    { cluster: "Heat Pump", keywords: ["heat pump repair", "heat pump installation", "heat pump cost", "heat pump vs furnace", "mini split installation"] },
  ],
  automationTemplates: [
    {
      name: "Missed Call Text-Back",
      trigger: "missed_call",
      actions: [
        { type: "send_sms", channel: "sms", template: "Hi! Thanks for calling {{company_name}}. We missed your call — how can we help with your HVAC needs? Reply here or call us back at {{phone}}.", fallback: "Hi! Thanks for contacting {{company_name}}. We're sorry we missed you — what can we help you with for your HVAC needs? Reply to this email or call us at {{phone}}." },
        { type: "send_email", channel: "email", template: "We received your call at {{company_name}}. Our team will reach out shortly. In the meantime, you can describe your HVAC issue by replying to this email." },
      ],
    },
    {
      name: "Estimate Follow-Up Sequence",
      trigger: "estimate_sent",
      actions: [
        { type: "wait", channel: "system", template: "Wait 24 hours" },
        { type: "send_email", channel: "email", template: "Hi {{first_name}}, just following up on the estimate we sent for {{service_type}}. Do you have any questions? We're here to help." },
        { type: "wait", channel: "system", template: "Wait 3 days" },
        { type: "send_sms", channel: "sms", template: "Hi {{first_name}}, this is {{company_name}}. Just checking if you had any questions about your HVAC estimate?", fallback: "Hi {{first_name}}, following up on your HVAC estimate from {{company_name}}. We'd love to help — any questions?" },
      ],
    },
    {
      name: "Review Request",
      trigger: "job_completed",
      actions: [
        { type: "wait", channel: "system", template: "Wait 2 hours" },
        { type: "send_sms", channel: "sms", template: "Hi {{first_name}}! Thank you for choosing {{company_name}}. If you're happy with our service, we'd appreciate a review: {{review_link}}", fallback: "Hi {{first_name}}! Thank you for choosing {{company_name}} for your HVAC service. We'd love to hear about your experience. Leave us a review here: {{review_link}}" },
      ],
    },
  ],
  pipelineStages: ["New Lead", "Contacted", "Estimate Sent", "Follow Up", "Job Scheduled", "In Progress", "Completed", "Review Requested", "Closed Won", "Closed Lost"],
  monthlyChecklist: [
    "Review and respond to all Google reviews",
    "Update Google Business Profile (posts, photos, hours)",
    "Check website speed and Core Web Vitals",
    "Publish 1 SEO blog post",
    "Review call tracking data and missed calls",
    "Check automation sequences for errors",
    "Review lead pipeline and follow up on stale leads",
    "Send monthly performance report to client",
    "Check local citation consistency (NAP)",
    "Review competitor rankings and adjust strategy",
  ],
};

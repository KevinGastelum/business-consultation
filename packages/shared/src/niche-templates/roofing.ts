import type { NicheTemplate } from "./types";

export const roofingTemplate: NicheTemplate = {
  niche: "ROOFING",
  displayName: "Roofing",
  description: "Residential and commercial roofing services",
  landingPage: {
    hero: {
      headline: "Dominate Your Local Roofing Market — Consistently Booked",
      subheadline: "Our Booked-Jobs System builds storm-proof lead generation with SEO, automations, and review systems that make your roofing company the obvious choice.",
      cta: "See Your Growth Plan",
    },
    problems: [
      "Storm season brings a flood of leads you can't capture fast enough",
      "Off-season months leave your crew with nothing to do",
      "Insurance restoration leads go to the roofers with the best online presence",
      "You're losing estimates because follow-up falls through the cracks",
      "Competitors with inferior work are winning because they market better",
    ],
    solutions: [
      "Storm-ready SEO pages that capture surge traffic when it matters most",
      "Year-round content strategy that drives inspection and maintenance leads in off-season",
      "Instant lead response with missed-call text-back",
      "Automated estimate follow-up sequences that close more jobs",
      "Review automation that builds trust before the first phone call",
    ],
    proofPoints: [
      "Average 4.1x increase in storm-season lead capture",
      "68% of off-season revenue gap closed through maintenance marketing",
      "Average estimate close rate improved from 23% to 41% with automated follow-up",
    ],
    faq: [
      { q: "How do you handle storm seasons?", a: "We pre-build storm-specific landing pages and ad campaigns that activate instantly when severe weather hits your area." },
      { q: "We do both residential and commercial — can you handle both?", a: "Yes. We create separate marketing funnels for residential and commercial, targeting the right audience for each." },
      { q: "How do you help with insurance restoration leads?", a: "We optimize for storm damage and insurance claim keywords, and build trust signals that make homeowners choose you for their insurance restoration." },
      { q: "What about off-season?", a: "We develop year-round content around roof inspections, maintenance, and preventive care to keep leads flowing even outside storm season." },
    ],
  },
  seoPages: [
    "roof-repair-[city]", "roof-replacement-[city]", "storm-damage-repair-[city]",
    "roof-inspection-[city]", "commercial-roofing-[city]",
    "metal-roofing-[city]", "shingle-repair-[city]",
    "roof-leak-repair-[city]", "gutter-installation-[city]",
    "roof-insurance-claim-[city]", "emergency-roof-repair-[city]",
    "roof-maintenance-[city]",
  ],
  keywordClusters: [
    { cluster: "Roof Repair", keywords: ["roof repair near me", "roof leak repair", "emergency roof repair", "fix roof", "roof repair cost"] },
    { cluster: "Roof Replacement", keywords: ["roof replacement cost", "new roof", "roof replacement near me", "reroof", "how much is a new roof"] },
    { cluster: "Storm Damage", keywords: ["storm damage roof repair", "hail damage roof", "wind damage repair", "roof insurance claim", "storm damage restoration"] },
    { cluster: "Commercial Roofing", keywords: ["commercial roofing", "flat roof repair", "commercial roof replacement", "TPO roofing", "commercial roof maintenance"] },
  ],
  automationTemplates: [
    {
      name: "Missed Call Text-Back",
      trigger: "missed_call",
      actions: [
        { type: "send_sms", channel: "sms", template: "Hi! Thanks for calling {{company_name}}. We missed your call — do you need a roof repair or inspection? Reply here and we'll get right back to you.", fallback: "Thanks for contacting {{company_name}}. We'd love to help with your roofing needs. Reply to this email or call us at {{phone}}." },
      ],
    },
    {
      name: "Estimate Follow-Up",
      trigger: "estimate_sent",
      actions: [
        { type: "wait", channel: "system", template: "Wait 48 hours" },
        { type: "send_email", channel: "email", template: "Hi {{first_name}}, following up on your roofing estimate. We know it's a big decision — happy to answer any questions about materials, timeline, or financing options." },
        { type: "wait", channel: "system", template: "Wait 5 days" },
        { type: "send_sms", channel: "sms", template: "Hi {{first_name}}, this is {{company_name}}. Just checking in on your roofing estimate. We have openings on the schedule this month if you'd like to move forward.", fallback: "Following up on your roofing estimate from {{company_name}}. We have openings this month. Reply or call us at {{phone}}." },
      ],
    },
    {
      name: "Review Request",
      trigger: "job_completed",
      actions: [
        { type: "wait", channel: "system", template: "Wait 3 hours" },
        { type: "send_sms", channel: "sms", template: "Hi {{first_name}}! Your new roof looks great. If you're happy with our work, a quick review would mean a lot: {{review_link}}", fallback: "Hi {{first_name}}! We hope you love your new roof. Your review helps other homeowners find quality roofers: {{review_link}}" },
      ],
    },
  ],
  pipelineStages: ["New Lead", "Contacted", "Inspection Scheduled", "Estimate Sent", "Follow Up", "Job Scheduled", "In Progress", "Completed", "Review Requested", "Closed Won", "Closed Lost"],
  monthlyChecklist: [
    "Review and respond to all Google reviews",
    "Update Google Business Profile with project photos",
    "Check website speed and Core Web Vitals",
    "Publish 1 SEO blog post (seasonal topics)",
    "Monitor weather alerts for storm-season prep",
    "Check automation sequences for errors",
    "Follow up on all open estimates",
    "Send monthly performance report to client",
    "Audit local citations",
    "Review competitor pricing and rankings",
  ],
};

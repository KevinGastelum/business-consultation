import type { NicheTemplate } from "./types";

export const restorationTemplate: NicheTemplate = {
  niche: "RESTORATION",
  displayName: "Restoration",
  description: "Water, fire, mold, and disaster restoration services",
  landingPage: {
    hero: {
      headline: "Be First on the Scene — Dominate Restoration Leads in Your Market",
      subheadline: "Our Booked-Jobs System makes your restoration company the first call for water, fire, and mold emergencies with SEO, instant response automations, and trust-building reviews.",
      cta: "Get Emergency-Ready",
    },
    problems: [
      "When disaster strikes, homeowners call whoever shows up first on Google",
      "Insurance adjusters refer to the same 3 companies — and you're not one of them",
      "You're spending on leads but your response time can't compete",
      "After-hours emergency calls go to voicemail and you lose the job",
      "You lack the online reviews to compete with national franchise brands",
    ],
    solutions: [
      "Emergency-optimized SEO that captures 'near me' searches 24/7",
      "Instant missed-call text-back with under-60-second response times",
      "Insurance company relationship campaigns to become a preferred vendor",
      "Aggressive review automation to build trust fast",
      "Content strategy that educates homeowners and builds authority",
    ],
    proofPoints: [
      "Average 5.2x increase in emergency lead capture within 60 days",
      "Under 30-second average lead response time with our automation",
      "Clients added to an average of 4 insurance preferred vendor lists within 12 months",
    ],
    faq: [
      { q: "How fast can leads be responded to?", a: "Our missed-call text-back fires within seconds. Combined with automated email responses, your average response time drops below 60 seconds." },
      { q: "Do you help with insurance company relationships?", a: "We build your online presence and review profile to make you an attractive preferred vendor for insurance adjusters and TPAs." },
      { q: "We handle multiple disaster types — can you market all of them?", a: "Yes. We create dedicated SEO pages and campaigns for water damage, fire damage, mold remediation, storm damage, and more." },
      { q: "How do you handle seasonal disaster spikes?", a: "We pre-build storm and seasonal landing pages that activate when disaster events occur in your area, capturing surge traffic." },
    ],
  },
  seoPages: [
    "water-damage-restoration-[city]", "fire-damage-restoration-[city]",
    "mold-remediation-[city]", "storm-damage-restoration-[city]",
    "flood-damage-repair-[city]", "smoke-damage-repair-[city]",
    "sewage-cleanup-[city]", "emergency-restoration-[city]",
    "commercial-restoration-[city]", "biohazard-cleanup-[city]",
    "contents-restoration-[city]", "board-up-services-[city]",
  ],
  keywordClusters: [
    { cluster: "Water Damage", keywords: ["water damage restoration", "water damage repair near me", "flood cleanup", "burst pipe water damage", "water extraction service"] },
    { cluster: "Fire & Smoke", keywords: ["fire damage restoration", "smoke damage repair", "fire cleanup service", "fire restoration near me", "soot cleaning"] },
    { cluster: "Mold Remediation", keywords: ["mold remediation near me", "mold removal cost", "black mold removal", "mold inspection", "mold testing"] },
    { cluster: "Emergency Services", keywords: ["emergency restoration", "24 hour restoration", "disaster cleanup", "emergency water removal", "storm damage repair"] },
  ],
  automationTemplates: [
    {
      name: "Missed Call Text-Back (URGENT)",
      trigger: "missed_call",
      actions: [
        { type: "send_sms", channel: "sms", template: "{{company_name}} here — we got your call. Do you have a water, fire, or mold emergency? Reply YES and our team will dispatch immediately.", fallback: "{{company_name}} received your call. If this is an emergency, reply to this email immediately with your address and we'll dispatch our team." },
      ],
    },
    {
      name: "Estimate Follow-Up",
      trigger: "estimate_sent",
      actions: [
        { type: "wait", channel: "system", template: "Wait 12 hours" },
        { type: "send_email", channel: "email", template: "Hi {{first_name}}, following up on the restoration estimate. We know dealing with damage is stressful — we're here to answer any questions and can start work as soon as you're ready." },
        { type: "wait", channel: "system", template: "Wait 2 days" },
        { type: "send_sms", channel: "sms", template: "Hi {{first_name}}, this is {{company_name}}. Checking in on your restoration estimate. We have crews available to start this week.", fallback: "Following up on your restoration estimate. Our team is ready to help. Reply or call {{phone}}." },
      ],
    },
    {
      name: "Review Request",
      trigger: "job_completed",
      actions: [
        { type: "wait", channel: "system", template: "Wait 1 day" },
        { type: "send_sms", channel: "sms", template: "Hi {{first_name}}, we're glad we could help restore your property. A review would help other families in emergencies find reliable help: {{review_link}}", fallback: "Hi {{first_name}}, your review helps other homeowners find quality restoration services. Leave a review: {{review_link}}" },
      ],
    },
  ],
  pipelineStages: ["Emergency Received", "Dispatched", "On Site", "Assessment Complete", "Insurance Filed", "Mitigation In Progress", "Rebuild", "Final Walk-Through", "Completed", "Review Requested", "Closed"],
  monthlyChecklist: [
    "Review and respond to all Google reviews",
    "Update Google Business Profile with restoration project photos",
    "Check website speed and Core Web Vitals",
    "Publish 1 SEO blog post (damage prevention, what to do in emergencies)",
    "Monitor weather alerts for disaster event prep",
    "Check automation response times and sequences",
    "Follow up on open insurance claims and estimates",
    "Send monthly performance report to client",
    "Audit local citations for NAP consistency",
    "Review insurance company referral status and outreach",
  ],
};

export const NICHES = ["HVAC", "PLUMBING", "ROOFING", "ELECTRICAL", "RESTORATION"] as const;
export type NicheType = (typeof NICHES)[number];

export const ROLES = ["ADMIN", "STAFF", "CLIENT_OWNER", "CLIENT_MEMBER"] as const;
export type RoleType = (typeof ROLES)[number];

export const PLAN_TIERS = {
  ESSENTIAL_CARE: {
    name: "Essential Care",
    slug: "essential-care",
    priceMonthly: 99700, // $997/mo in cents
    tagline: "Maintenance & monitoring for steady growth",
    features: [
      "Website maintenance & hosting",
      "Monthly SEO health check",
      "Google Business Profile management",
      "Basic review request automation",
      "Monthly performance report",
      "Email support (48h response)",
    ],
  },
  GROWTH_OPS: {
    name: "Growth Ops",
    slug: "growth-ops",
    priceMonthly: 249700, // $2,497/mo
    tagline: "Active marketing & lead generation",
    features: [
      "Everything in Essential Care",
      "2 new SEO-optimized pages/month",
      "Local SEO campaign management",
      "Missed-call text-back automation",
      "Estimate follow-up sequences",
      "Review generation campaigns",
      "CRM pipeline management",
      "Bi-weekly strategy calls",
      "Priority support (24h response)",
    ],
  },
  SCALE_OPS: {
    name: "Scale Ops",
    slug: "scale-ops",
    priceMonthly: 499700, // $4,997/mo
    tagline: "Full-service growth engine",
    features: [
      "Everything in Growth Ops",
      "4 new pages + 4 blog posts/month",
      "Multi-location SEO management",
      "Advanced automation workflows",
      "A/B testing & conversion optimization",
      "Competitor monitoring & alerts",
      "Custom reporting dashboard",
      "Weekly strategy calls",
      "Dedicated account manager",
      "Same-day priority support",
    ],
  },
} as const;

export const SETUP_PACKAGES = {
  STARTER: {
    name: "Quick Start",
    price: 299700, // $2,997
    description: "5-page website + basic SEO setup",
  },
  PROFESSIONAL: {
    name: "Professional Launch",
    price: 599700, // $5,997
    description: "10-page website + full SEO + CRM + automations",
  },
  ENTERPRISE: {
    name: "Enterprise Build",
    price: 999700, // $9,997
    description: "Custom website + multi-location SEO + full automation suite",
  },
} as const;

export const PIPELINE_STAGES = [
  { value: "NEW_LEAD", label: "New Lead" },
  { value: "CONTACTED", label: "Contacted" },
  { value: "ESTIMATE_SENT", label: "Estimate Sent" },
  { value: "ESTIMATE_FOLLOW_UP", label: "Follow Up" },
  { value: "JOB_SCHEDULED", label: "Job Scheduled" },
  { value: "IN_PROGRESS", label: "In Progress" },
  { value: "COMPLETED", label: "Completed" },
  { value: "REVIEW_REQUESTED", label: "Review Requested" },
  { value: "CLOSED_WON", label: "Closed Won" },
  { value: "CLOSED_LOST", label: "Closed Lost" },
] as const;

export const TICKET_CATEGORIES = [
  { value: "WEBSITE", label: "Website" },
  { value: "SEO", label: "SEO" },
  { value: "AUTOMATION", label: "Automation" },
  { value: "MAINTENANCE", label: "Maintenance" },
  { value: "CONTENT", label: "Content" },
  { value: "OTHER", label: "Other" },
] as const;

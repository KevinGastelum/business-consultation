export interface NicheTemplate {
  niche: string;
  displayName: string;
  description: string;
  landingPage: {
    hero: { headline: string; subheadline: string; cta: string };
    problems: string[];
    solutions: string[];
    proofPoints: string[];
    faq: { q: string; a: string }[];
  };
  seoPages: string[];
  keywordClusters: { cluster: string; keywords: string[] }[];
  automationTemplates: {
    name: string;
    trigger: string;
    actions: { type: string; channel: string; template: string; fallback?: string }[];
  }[];
  pipelineStages: string[];
  monthlyChecklist: string[];
}

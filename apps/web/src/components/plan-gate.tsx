
"use client";

import { usePlan } from "@/hooks/use-plan";
// We import PLAN_TIERS to look up plan names
// If @bookjobs/shared is not properly aliased for Client Components, this could be tricky, 
// but usually monorepo setup handles it. Otherwise we redefine.
import { PLAN_TIERS } from "@bookjobs/shared";

type PlanSlug = "essential-care" | "growth-ops" | "scale-ops";

interface PlanGateProps {
  requiredPlan: PlanSlug;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

const PLAN_LEVELS: Record<PlanSlug, number> = {
  "essential-care": 1,
  "growth-ops": 2,
  "scale-ops": 3,
};

export function PlanGate({ requiredPlan, children, fallback }: PlanGateProps) {
  const { plan: currentPlan, loading } = usePlan();

  if (loading) return null;

  const currentLevel = PLAN_LEVELS[currentPlan.slug as PlanSlug] || 0;
  const requiredLevel = PLAN_LEVELS[requiredPlan] || 1;

  if (currentLevel >= requiredLevel) {
    return <>{children}</>;
  }

  if (fallback) return <>{fallback}</>;

  // Find plan name by slug
  const planNames: Record<PlanSlug, string> = {
    "essential-care": "Essential Care",
    "growth-ops": "Growth Ops",
    "scale-ops": "Scale Ops"
  };

  return (
    <div className="p-6 border border-primary-200 bg-primary-50 rounded-xl text-center shadow-sm">
      <div className="mx-auto w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-3">
        <span className="text-2xl">🔒</span>
      </div>
      <h3 className="text-lg font-bold text-primary-900 mb-2">Upgrade Required</h3>
      <p className="text-primary-800 mb-6 text-sm max-w-sm mx-auto">
        This feature is exclusive to the <span className="font-semibold">{planNames[requiredPlan]}</span> plan and above.
      </p>
      <button className="px-5 py-2.5 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors shadow-sm">
        View Pricing
      </button>
    </div>
  );
}

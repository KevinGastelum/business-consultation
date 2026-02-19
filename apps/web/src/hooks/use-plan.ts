
"use client";

import { useState } from "react";

export interface Plan {
  slug: string;
  name: string;
}

export function usePlan() {
  // Mock default plan for Phase 3 "Placeholder" requirement
  const [plan] = useState<Plan>({ slug: "growth-ops", name: "Growth Ops" }); 
  const [loading] = useState(false);

  return { plan, loading };
}

export type { NicheTemplate } from "./types";
export { hvacTemplate } from "./hvac";
export { plumbingTemplate } from "./plumbing";
export { roofingTemplate } from "./roofing";
export { electricalTemplate } from "./electrical";
export { restorationTemplate } from "./restoration";

import { hvacTemplate } from "./hvac";
import { plumbingTemplate } from "./plumbing";
import { roofingTemplate } from "./roofing";
import { electricalTemplate } from "./electrical";
import { restorationTemplate } from "./restoration";
import type { NicheTemplate } from "./types";

export const allNicheTemplates: Record<string, NicheTemplate> = {
  HVAC: hvacTemplate,
  PLUMBING: plumbingTemplate,
  ROOFING: roofingTemplate,
  ELECTRICAL: electricalTemplate,
  RESTORATION: restorationTemplate,
};

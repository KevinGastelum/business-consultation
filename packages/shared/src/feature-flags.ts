/**
 * Feature Flags — reads from environment, all paid features default OFF.
 */
export const featureFlags = {
  get enableStripe(): boolean {
    return process.env.ENABLE_STRIPE === "true";
  },
  get enableSms(): boolean {
    return process.env.ENABLE_SMS === "true";
  },
  get enableFileUploads(): boolean {
    return process.env.ENABLE_FILE_UPLOADS === "true";
  },
  get enableEmail(): boolean {
    return !!process.env.RESEND_API_KEY;
  },
} as const;

export type FeatureFlags = typeof featureFlags;

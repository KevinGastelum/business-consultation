/**
 * Storage Provider Adapter — Local/dev by default. File uploads behind feature flag.
 */
export interface StorageProvider {
  name: string;
  upload(key: string, data: Buffer | Uint8Array, contentType?: string): Promise<{ success: boolean; url?: string; error?: string }>;
  getUrl(key: string): Promise<string | null>;
  delete(key: string): Promise<{ success: boolean; error?: string }>;
}

/** Noop storage — file uploads disabled. */
export class NoopStorageProvider implements StorageProvider {
  name = "noop";

  async upload() {
    return { success: false, error: "File uploads are disabled. Enable with ENABLE_FILE_UPLOADS=true" };
  }
  async getUrl() {
    return null;
  }
  async delete() {
    return { success: false, error: "File uploads are disabled" };
  }
}

export function createStorageProvider(): StorageProvider {
  if (process.env.ENABLE_FILE_UPLOADS !== "true") {
    return new NoopStorageProvider();
  }
  // R2/S3 adapter would be added here
  return new NoopStorageProvider();
}

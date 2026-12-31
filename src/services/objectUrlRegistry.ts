/**
 * Tracks every Blob URL created for previews/thumbnails so they can be
 * revoked deterministically. Nothing else in the app should call
 * URL.createObjectURL / URL.revokeObjectURL directly — go through here.
 *
 * Why: leaked object URLs keep Blob data alive in memory even after the
 * page is deleted or the session is reset. Revoking on reset/download
 * enforces the zero-persistence rule in practice, not just on paper.
 */

const urls = new Set<string>();

export function createObjectUrl(blob: Blob): string {
  const url = URL.createObjectURL(blob);
  urls.add(url);
  return url;
}

export function revokeObjectUrl(url: string): void {
  if (urls.delete(url)) {
    URL.revokeObjectURL(url);
  }
}

export function revokeAllObjectUrls(): void {
  for (const url of urls) {
    URL.revokeObjectURL(url);
  }
  urls.clear();
}

export function trackedUrlCount(): number {
  return urls.size;
}

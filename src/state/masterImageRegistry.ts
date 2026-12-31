import type { PageId } from '@/types/page';

/**
 * Immutable store of processed master images, one per page.
 *
 * Once a master is stored for a page, it CANNOT be overwritten. This is
 * the structural enforcement of the lossless guarantee: no downstream
 * step (annotation compositing, PDF export) can silently replace a
 * page's master image with a resized or re-encoded version.
 *
 * To change a page's master, the caller must explicitly clearMaster()
 * first — which is the signal that the page is being re-processed and
 * the old master is no longer valid.
 */

export interface MasterImage {
  pageId: PageId;
  blob: Blob;
  width: number;
  height: number;
}

const masters = new Map<PageId, MasterImage>();

export function setMaster(master: MasterImage): void {
  if (masters.has(master.pageId)) {
    throw new Error(
      `[masterImageRegistry] Master already exists for page "${master.pageId}". ` +
        `Call clearMaster() before replacing.`,
    );
  }
  masters.set(master.pageId, master);
}

export function getMaster(pageId: PageId): MasterImage | undefined {
  return masters.get(pageId);
}

export function clearMaster(pageId: PageId): void {
  masters.delete(pageId);
}

export function clearAllMasters(): void {
  masters.clear();
}

export function listMasters(): MasterImage[] {
  return [...masters.values()];
}

export function masterCount(): number {
  return masters.size;
}

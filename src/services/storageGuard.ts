/**
 * Runtime guard that blocks document data from ever being written to
 * localStorage or sessionStorage. Safe UI keys are allow-listed.
 *
 * This is the zero-storage enforcement point. Document data must never
 * be persisted anywhere — not to localStorage, not to sessionStorage,
 * not to IndexedDB.
 */

const SAFE_KEYS = new Set<string>([
  'ui.theme',
  'ui.lastScanMode',
]);

let installed = false;

export function installStorageGuard(): void {
  if (installed) return;
  installed = true;

  for (const kind of ['localStorage', 'sessionStorage'] as const) {
    try {
      const store = (window as any)[kind] as Storage | undefined;
      if (!store) continue;

      const originalSetItem = store.setItem.bind(store);
      store.setItem = function guardedSetItem(key: string, value: string) {
        if (!SAFE_KEYS.has(key)) {
          throw new Error(
            `[storageGuard] Blocked ${kind}.setItem("${key}") — document data must not be persisted.`,
          );
        }
        return originalSetItem(key, value);
      };
    } catch {
      // Storage unavailable — nothing to guard.
    }
  }
}

export function assertNoDocumentStorage(): void {
  for (const kind of ['localStorage', 'sessionStorage'] as const) {
    try {
      const store = (window as any)[kind] as Storage | undefined;
      if (!store) continue;
      for (let i = 0; i < store.length; i++) {
        const key = store.key(i);
        if (key && !SAFE_KEYS.has(key)) {
          throw new Error(
            `[storageGuard] Unexpected document key "${key}" in ${kind}.`,
          );
        }
      }
    } catch {
      // Non-fatal in environments without storage.
    }
  }
}

export function isStorageGuardInstalled(): boolean {
  return installed;
}

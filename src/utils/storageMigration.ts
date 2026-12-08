/** Copy legacy browser storage values once, only when the new key is absent. */
export function migrateStorageKeys(
  mappings: Array<{ oldKey: string; newKey: string }>,
  stores: Storage[] = [localStorage, sessionStorage],
): void {
  for (const { oldKey, newKey } of mappings) {
    for (const store of stores) {
      const oldValue = store.getItem(oldKey)
      if (oldValue !== null && store.getItem(newKey) === null) {
        store.setItem(newKey, oldValue)
        store.removeItem(oldKey)
      }
    }
  }
}

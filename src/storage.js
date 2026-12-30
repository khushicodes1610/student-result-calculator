const STORAGE_KEY = "src_saved_results_v1";
const MAX_HISTORY = 25;

export function loadHistory(storage = globalThis.localStorage) {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveResult(entry, storage = globalThis.localStorage) {
  const history = loadHistory(storage);
  const record = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
    savedAt: new Date().toISOString(),
    ...entry,
  };
  const updated = [record, ...history].slice(0, MAX_HISTORY);
  storage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return record;
}

export function deleteResult(id, storage = globalThis.localStorage) {
  const updated = loadHistory(storage).filter((item) => item.id !== id);
  storage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function clearHistory(storage = globalThis.localStorage) {
  storage.removeItem(STORAGE_KEY);
}

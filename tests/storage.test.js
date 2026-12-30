import assert from "node:assert/strict";
import test from "node:test";
import { clearHistory, deleteResult, loadHistory, saveResult } from "../src/storage.js";

function createMemoryStorage() {
  const store = new Map();
  return {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => store.set(key, String(value)),
    removeItem: (key) => store.delete(key),
  };
}

test("saveResult, loadHistory, deleteResult, and clearHistory manage saved records", () => {
  const storage = createMemoryStorage();
  assert.deepEqual(loadHistory(storage), []);

  const rec = saveResult({ studentName: "Khushi", semester: "Sem 3", result: { percentage: 85, sgpa: 9.0, grade: "A+" } }, storage);
  const loaded = loadHistory(storage);
  assert.equal(loaded.length, 1);
  assert.equal(loaded[0].studentName, "Khushi");

  deleteResult(rec.id, storage);
  assert.equal(loadHistory(storage).length, 0);

  saveResult({ studentName: "A", semester: "S1", result: { percentage: 75, sgpa: 8.0, grade: "A" } }, storage);
  clearHistory(storage);
  assert.equal(loadHistory(storage).length, 0);
});

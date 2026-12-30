import assert from "node:assert/strict";
import test from "node:test";
import { applyTheme, getPreferredTheme, toggleTheme } from "../src/theme.js";

function createMockRoot() {
  return { dataset: {} };
}

function createMemoryStorage(initial = {}) {
  const store = new Map(Object.entries(initial));
  return {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
  };
}

test("applyTheme and toggleTheme update root dataset and storage", () => {
  const root = createMockRoot();
  const storage = createMemoryStorage();

  assert.equal(applyTheme("dark", root, storage), "dark");
  assert.equal(root.dataset.theme, "dark");
  assert.equal(getPreferredTheme(storage), "dark");

  assert.equal(toggleTheme(root, storage), "light");
  assert.equal(root.dataset.theme, "light");
});

const THEME_KEY = "src_theme_v1";

export function getPreferredTheme(storage = globalThis.localStorage) {
  try {
    const saved = storage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // Ignore storage errors in restricted contexts.
  }
  if (globalThis.matchMedia?.("(prefers-color-scheme: dark)").matches) {
    return "dark";
  }
  return "light";
}

export function applyTheme(theme, root = document.documentElement, storage = globalThis.localStorage) {
  const next = theme === "dark" ? "dark" : "light";
  root.dataset.theme = next;
  try {
    storage.setItem(THEME_KEY, next);
  } catch {
    // Ignore storage errors in restricted contexts.
  }
  return next;
}

export function toggleTheme(root = document.documentElement, storage = globalThis.localStorage) {
  const current = root.dataset.theme === "dark" ? "dark" : "light";
  return applyTheme(current === "dark" ? "light" : "dark", root, storage);
}

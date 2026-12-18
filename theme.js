"use strict";
(() => {
  const root = document.documentElement;
  const storageKey = "finpulse-theme-v1";
  const readTheme = () => {
    try { return localStorage.getItem(storageKey) === "dark" ? "dark" : "light"; }
    catch { return "light"; }
  };
  const applyTheme = (theme) => {
    const next = theme === "dark" ? "dark" : "light";
    root.dataset.theme = next;
    const button = document.getElementById("theme-toggle");
    if (button) {
      button.textContent = next === "dark" ? "Light mode" : "Dark mode";
      button.setAttribute("aria-pressed", String(next === "dark"));
    }
  };
  // Loaded synchronously in <head>, before stylesheets can paint.
  applyTheme(readTheme());
  document.addEventListener("DOMContentLoaded", () => {\n    if (document.body?.classList.contains("embed-mode") && !document.getElementById("theme-toggle")) {\n      const button = document.createElement("button");\n      button.type = "button";\n      button.id = "theme-toggle";\n      button.className = "theme-toggle embed-theme-toggle";\n      button.textContent = "Dark mode";\n      button.setAttribute("aria-pressed", "false");\n      button.setAttribute("aria-label", "Toggle color theme");\n      document.body.appendChild(button);\n    }\n    applyTheme(readTheme());\n  }, { once: true });
  document.addEventListener("click", (event) => {
    const button = event.target instanceof Element ? event.target.closest("#theme-toggle") : null;
    if (!button) return;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem(storageKey, next); } catch {}
    applyTheme(next);
  });
  window.addEventListener("storage", (event) => {
    if (event.key === storageKey) applyTheme(event.newValue === "dark" ? "dark" : "light");
  });
})();

"use strict";
(() => {
  const root = document.documentElement;
  const routeParams = new URLSearchParams(window.location.search);
  const isToolRouteEarly = routeParams.has("tool") || Boolean(root.dataset.toolId);
  const isHomeRouteEarly =
    window.location.pathname === "/" ||
    window.location.pathname.endsWith("/index.html");
  if (isToolRouteEarly) root.classList.add("tool-route");
  else if (isHomeRouteEarly) root.classList.add("home-route");
  const storageKey = "finpulse-theme-v1";
  const readTheme = () => {
    try { return localStorage.getItem(storageKey) === "dark" ? "dark" : "light"; }
    catch { return "light"; }
  };
  const applyTheme = (theme) => {
    const next = theme === "dark" ? "dark" : "light";
    root.dataset.theme = next;
    document.querySelectorAll("#theme-toggle").forEach((button) => {
      button.textContent = next === "dark" ? "Light mode" : "Dark mode";
      button.setAttribute("aria-pressed", String(next === "dark"));
    });
  };
  // Loaded synchronously in <head>, before stylesheets can paint.
  applyTheme(readTheme());
  document.addEventListener("DOMContentLoaded", () => {
    const year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());
    if (document.body?.classList.contains("embed-mode")) {
      const existingButtons = [...document.querySelectorAll("#theme-toggle")];
      let button = existingButtons.shift();
      existingButtons.forEach((duplicate) => duplicate.remove());
      if (!button) {
        button = document.createElement("button");
        button.type = "button";
        button.id = "theme-toggle";
        button.className = "theme-toggle";
        button.textContent = "Dark mode";
        button.setAttribute("aria-pressed", "false");
      }
      button.classList.add("embed-theme-toggle");
      button.setAttribute("aria-label", "Toggle color theme");
      document.body.appendChild(button);
    }
    applyTheme(readTheme());
  }, { once: true });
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

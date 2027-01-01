"use strict";
const routeParams = new URLSearchParams(location.search);
const root = document.documentElement;
window.FinPulseInitialToolId = routeParams.get("tool") || root.dataset.toolId || null;
const isToolRoute =
  routeParams.has("tool") ||
  root.dataset.staticPrerender === "true" ||
  Boolean(root.dataset.toolId) ||
  root.classList.contains("tool-route");
const isStaticToolRoute =
  isToolRoute && root.dataset.staticPrerender === "true";
if (routeParams.get("embed") === "1") document.body?.classList.add("embed-mode");
if (isStaticToolRoute && routeParams.has("tool")) {
  const searchParams = new URLSearchParams(location.search);
  const requestedToolId = searchParams.get("tool");
  searchParams.delete("tool");
  const pathname =
    requestedToolId && requestedToolId !== root.dataset.toolId
      ? `/tools/${encodeURIComponent(requestedToolId)}/`
      : location.pathname;
  const search = searchParams.toString();
  history.replaceState(
    history.state,
    "",
    `${pathname}${search ? `?${search}` : ""}`,
  );
}
if (!isStaticToolRoute && routeParams.has("tool") && (location.hostname === "finpulsehub.net" || location.hostname.endsWith(".finpulsehub.net"))) {
  const requestedToolId = routeParams.get("tool");
  if (requestedToolId && /^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(requestedToolId)) {
    const searchParams = new URLSearchParams(location.search);
    searchParams.delete("tool");
    const search = searchParams.toString();
    const pathname = `/tools/${encodeURIComponent(requestedToolId)}/`;
    history.replaceState(history.state, "", `${pathname}${search ? `?${search}` : ""}`);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = new URL(pathname, location.origin).href;
  }
}
const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());

const routeManifest = document.getElementById("route-scripts");
let routeScriptSources = [];
try {
  const parsedRouteScripts = JSON.parse(routeManifest?.textContent || "[]");
  if (!Array.isArray(parsedRouteScripts) || parsedRouteScripts.some((src) => typeof src !== "string" || !/^[a-z0-9./_-]+(?:\?v=[a-f0-9]{12})?$/i.test(src))) {
    throw new TypeError("Invalid route script manifest");
  }
  routeScriptSources = parsedRouteScripts;
} catch (error) {
  console.error("FinPulse route script manifest could not be read", error);
}
// The homepage only needs its settings and deferred calculator bundles.
// Avoid creating script elements for every calculator runtime on the landing page.
const activeRouteScriptSources = isToolRoute
  ? routeScriptSources
  : routeScriptSources.filter((src) => {
      const file = src.split("/").pop().split("?")[0];
      return ["global-context.js", "home-calculator-core.js", "home-calculator.js"].includes(file);
    });
const declarations = activeRouteScriptSources.map((src) => {
  const declaration = document.createElement("script");
  declaration.setAttribute("src", src);
  return declaration;
});
const supportsContentVisibility =
  typeof window.CSS !== "undefined" &&
  typeof window.CSS.supports === "function" &&
  window.CSS.supports("content-visibility", "auto");
const loadedScripts = new Map();
const pendingValues = new Map();
const homeOnly = new Set([
  "global-context.js",
  "home-calculator-core.js",
  "home-calculator.js",
]);
const deferredHome = [];
const pendingInteractions = [];
let hydrationPromise = null;

function loadScript(declaration) {
  const src = declaration.getAttribute("src");
  if (loadedScripts.has(src)) return loadedScripts.get(src);
  const script = declaration.cloneNode(false);
  script.type = "text/javascript";
  script.async = false;
  script.removeAttribute("defer");
  script.dataset.routeLoaded = "true";
  const promise = new Promise((resolve, reject) => {
    script.addEventListener("load", resolve, { once: true });
    script.addEventListener(
      "error",
      () => reject(new Error(`Failed to load route script: ${src}`)),
      { once: true },
    );
    document.body.appendChild(script);
  });
  loadedScripts.set(src, promise);
  promise.catch(() => loadedScripts.delete(src));
  return promise;
}

function waitForAppReady() {
  if (root.dataset.appReady === "true") return Promise.resolve();
  return new Promise((resolve, reject) => {
    const observer = new MutationObserver(() => {
      if (root.dataset.appReady === "true") {
        clearTimeout(timeout);
        observer.disconnect();
        resolve();
      }
    });
    const timeout = setTimeout(() => {
      observer.disconnect();
      reject(new Error("Calculator app did not become ready after loading"));
    }, 30000);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["data-app-ready"],
    });
  });
}

function startToolHydration() {
  if (hydrationPromise) return hydrationPromise;
  root.dataset.appLoading = "true";
  document.getElementById("app")?.setAttribute("aria-busy", "true");
  // Static tool pages need shared calculator/runtime bundles, but never homepage-only bundles.
  const toolRouteExcludedScripts = new Set([
    "home-directory-search.js",
    "home-calculator-core.js",
    "home-calculator.js",
  ]);
  const toolRouteDeclarations = declarations.filter((declaration) => {
    const file = new URL(declaration.getAttribute("src"), document.baseURI).pathname.split("/").pop();
    return !toolRouteExcludedScripts.has(file);
  });
  hydrationPromise = Promise.all(toolRouteDeclarations.map(loadScript))
    .then(waitForAppReady)
    .then(() => {
      for (const [id, value] of pendingValues) {
        const control = document.getElementById(id);
        if (!control) continue;
        control.value = value;
        control.dispatchEvent(new Event("input", { bubbles: true }));
        control.dispatchEvent(new Event("change", { bubbles: true }));
      }
      pendingValues.clear();
      delete root.dataset.appLoading;
      document.getElementById("app")?.removeAttribute("aria-busy");
      const interactions = pendingInteractions.splice(0);
      for (const action of interactions) {
        if (action.type === "submit") {
          if (action.target?.isConnected) action.target.requestSubmit();
          continue;
        }
        // Keep the original static DOM node: it survives hydration on prerendered tool pages.
        if (action.target?.isConnected) action.target.click();
      }
      return true;
    })
    .catch((error) => {
      delete root.dataset.appLoading;
      document.getElementById("app")?.removeAttribute("aria-busy");
      pendingInteractions.length = 0;
      pendingValues.clear();
      hydrationPromise = null;
      throw error;
    });
  return hydrationPromise;
}

function relevantTarget(target) {
  return (
    target instanceof Element &&
    target.closest("#app, #categories, #tool-search-bar, #global-context-panel")
  );
}
function rememberControl(target) {
  if (
    target instanceof HTMLInputElement ||
    target instanceof HTMLSelectElement ||
    target instanceof HTMLTextAreaElement
  ) {
    if (target.id) pendingValues.set(target.id, target.value);
  }
}
function hydrateOnInteraction(event) {
  if (
    !isStaticToolRoute ||
    root.dataset.appReady === "true" ||
    !relevantTarget(event.target)
  ) {
    return;
  }
  rememberControl(event.target);
  startToolHydration().catch((error) => console.error(error));
}

function hasSavedCountryState() {
  try {
    const savedContext = JSON.parse(
      localStorage.getItem("finpulse-global-context-v1") || "null",
    );
    if (savedContext?.countryCode || savedContext?.financialJurisdiction) {
      return true;
    }
    const prefix = "finpulse:country-pilot:";
    for (let index = 0; index < localStorage.length; index += 1) {
      const key = localStorage.key(index);
      if (key?.startsWith(prefix) && key.includes(`:${root.dataset.toolId}:`)) {
        return true;
      }
    }
  } catch {}
  return false;
}

if (isStaticToolRoute) {
  window.FinPulseHydrate = startToolHydration;
  document.addEventListener("focusin", hydrateOnInteraction, true);
  document.addEventListener("input", hydrateOnInteraction, true);
  document.addEventListener("change", hydrateOnInteraction, true);
  document.addEventListener(
    "click",
    (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target || !relevantTarget(target)) return;
      if (root.dataset.appReady !== "true") {
        const copyButton = target.closest("#copy-embed");
        if (copyButton) {
          event.preventDefault();
          event.stopImmediatePropagation();
          const field = document.getElementById("embed-code");
          const text = field?.value || field?.textContent || "";
          const showFeedback = copied => {
            const label = "Copy embed code";
            const oldTimer = copyButton._finPulseCopyTimer;
            if (oldTimer) clearTimeout(oldTimer);
            copyButton.textContent = copied ? "Copied" : "Copy failed";
            copyButton.dataset.copyState = copied ? "success" : "error";
            copyButton.setAttribute("aria-label", copied ? "Embed code copied" : "Copy failed; select the embed code manually");
            copyButton._finPulseCopyTimer = setTimeout(() => {
              copyButton.textContent = label;
              delete copyButton.dataset.copyState;
              copyButton.removeAttribute("aria-label");
              delete copyButton._finPulseCopyTimer;
            }, 1800);
          };
          const fallbackCopy = value => {
            if (!value) return false;
            const temporary = document.createElement("textarea");
            temporary.value = value;
            temporary.setAttribute("readonly", "");
            temporary.style.position = "fixed";
            temporary.style.left = "-9999px";
            temporary.style.opacity = "0";
            document.body.appendChild(temporary);
            temporary.select();
            temporary.setSelectionRange(0, temporary.value.length);
            let copied = false;
            try { copied = document.execCommand("copy") === true; } catch {}
            temporary.remove();
            return copied;
          };
          (async () => {
            let copied = false;
            try {
              if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
                await navigator.clipboard.writeText(text);
                copied = true;
              }
            } catch {}
            if (!copied) copied = fallbackCopy(text);
            showFeedback(copied);
          })();
          return;
        }
      }
      if (root.dataset.appReady === "true") return;
      // Native anchors must navigate immediately; hydration must not race their default action.
      if (target.closest("a[href]")) return;
      const button = target.closest("button");
      if (button) {
        // Queue the exact button node so even controls without IDs/data attributes replay once.
        pendingInteractions.push({ type: "click", target: button });
        event.preventDefault();
      }
      startToolHydration().catch((error) => console.error(error));
    },
    true,
  );
  document.addEventListener(
    "submit",
    (event) => {
      if (
        root.dataset.appReady === "true" ||
        !relevantTarget(event.target)
      ) {
        return;
      }
      pendingInteractions.push({ type: "submit", target: event.target });
      event.preventDefault();
      startToolHydration().catch((error) => console.error(error));
    },
    true,
  );
} else {
  if (!isToolRoute) {
    const searchInput = document.getElementById("search");
    const directory = document.getElementById("tool-links");
    const searchCount = document.getElementById("tool-count");
    directory?.setAttribute("data-search-ready", "true");
    let searchLoaded = false;
    let searchLoading = false;
    const normalizeSearchText = (value) =>
      String(value || "")
        .normalize("NFKC")
        .replace(/\s+/gu, " ")
        .trim()
        .toLocaleLowerCase();
    const matchesSearchPhrase = (text, query) => {
      const value = normalizeSearchText(text);
      const index = value.indexOf(query);
      if (index < 0) return false;
      const isWord = (character) =>
        character !== "" && /[\p{L}\p{N}]/u.test(character);
      return (
        !isWord(value[index - 1] || "") &&
        !isWord(value[index + query.length] || "")
      );
    };
    // Keep result visibility synchronous while the optional search bundle loads.
    const filterDirectoryImmediately = () => {
      if (!directory || !searchInput) return;
      const query = normalizeSearchText(searchInput.value);
      const disclosure = directory.closest("details");
      if (query && disclosure) disclosure.open = true;
      let visibleCount = 0;
      directory.querySelectorAll(".tool-category-group").forEach((category) => {
        let categoryVisible = false;
        if (query && supportsContentVisibility) {
          category.style.contentVisibility = "visible";
          category.style.containIntrinsicSize = "none";
        } else {
          category.style.removeProperty("content-visibility");
          category.style.removeProperty("contain-intrinsic-size");
        }
        category
          .querySelectorAll(".tool-subcategory-group")
          .forEach((subcategory) => {
            let subcategoryVisible = false;
            if (query && supportsContentVisibility) {
              subcategory.style.contentVisibility = "visible";
              subcategory.style.containIntrinsicSize = "none";
            } else {
              subcategory.style.removeProperty("content-visibility");
              subcategory.style.removeProperty("contain-intrinsic-size");
            }
            subcategory.querySelectorAll("li").forEach((item) => {
              const match =
                !query ||
                normalizeSearchText(item.textContent).includes(query) ||
                matchesSearchPhrase(
                  subcategory.querySelector("h4")?.textContent,
                  query,
                ) ||
                matchesSearchPhrase(
                  category.querySelector(".category-title")?.textContent,
                  query,
                );
              item.hidden = !match;
              item.style.display = match ? "" : "none";
              if (match) {
                subcategoryVisible = true;
                categoryVisible = true;
                visibleCount += 1;
              }
            });
            subcategory.hidden = !subcategoryVisible;
          });
        category.hidden = !categoryVisible;
      });
      if (searchCount) searchCount.textContent = String(visibleCount);
    };
    const loadDirectorySearch = () => {
      if (searchLoaded) {
        searchInput?.dispatchEvent(new Event("input", { bubbles: true }));
        return;
      }
      if (searchLoading) return;
      searchLoading = true;
      const script = document.createElement("script");
      script.src = "/home-directory-search.js";
      script.addEventListener(
        "load",
        () => {
          searchLoaded = true;
          searchLoading = false;
          searchInput?.dispatchEvent(new Event("input", { bubbles: true }));
        },
        { once: true },
      );
      script.addEventListener(
        "error",
        () => {
          searchLoading = false;
          console.error(new Error("Failed to load home-directory-search.js"));
        },
        { once: true },
      );
      document.body.appendChild(script);
    };
    searchInput?.addEventListener(
      "input",
      (event) => {
        filterDirectoryImmediately();
        if (searchLoaded) return;
        event.stopImmediatePropagation();
        loadDirectorySearch();
      },
      true,
    );
    // Guard the native GET submit synchronously, including while the lazy search
    // bundle is still loading; the bundle's input handler performs the filtering.
    document.getElementById("tool-search-bar")?.addEventListener(
      "submit",
      (event) => {
        event.preventDefault();
        filterDirectoryImmediately();
        loadDirectorySearch();
      },
      true,
    );
  }
  declarations.forEach((declaration) => {
    const src = declaration.getAttribute("src");
    const file = new URL(src, document.baseURI).pathname.split("/").pop();
    if (file === "home-directory-search.js") return;
    if (!isToolRoute && !homeOnly.has(file)) return;
    if (isToolRoute && homeOnly.has(file) && file !== "global-context.js") return;
    if (!isToolRoute && file === "global-context.js") return;
    if (
      !isToolRoute &&
      (file === "home-calculator-core.js" || file === "home-calculator.js")
    ) {
      deferredHome.push(src);
      return;
    }
    loadScript(declaration).catch((error) => console.error(error));
  });
  if (!isToolRoute) {
    document
      .getElementById("global-context-panel")
      ?.addEventListener("toggle", (event) => {
        if (!event.currentTarget.open) return;
        const declaration = declarations.find((script) =>
          new URL(script.getAttribute("src"), document.baseURI).pathname.endsWith("/global-context.js"),
        );
        if (declaration) {
          loadScript(declaration).catch((error) => console.error(error));
        }
      });
    const activateHomeCalculator = () => {
      const files = deferredHome.splice(0);
      files.forEach((src) => {
        const declaration = declarations.find(
          (script) => script.getAttribute("src") === src,
        );
        if (declaration) {
          loadScript(declaration).catch((error) => console.error(error));
        }
      });
    };
    const calculator = document.getElementById("home-calculator");
    const hasFinePointer = typeof window.matchMedia !== "function" || window.matchMedia("(pointer: fine)").matches;
    if (hasFinePointer) {
      calculator?.addEventListener("pointerover", activateHomeCalculator, {
        once: true,
        passive: true,
      });
    }
    calculator?.addEventListener("focusin", activateHomeCalculator, {
      once: true,
    });
    calculator?.addEventListener("touchstart", activateHomeCalculator, {
      once: true,
      passive: true,
    });
    // Keep homepage calculator bundles dormant through first paint and the
    // initial Lighthouse window. Interaction handlers still activate immediately.
    if (deferredHome.length) {
      const scheduleBackgroundActivation = () => {
        window.setTimeout(activateHomeCalculator, 30000);
      };
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(scheduleBackgroundActivation, { timeout: 1000 });
      } else {
        window.setTimeout(activateHomeCalculator, 30000);
      }
    }
  }
}

if (isStaticToolRoute && hasSavedCountryState()) {
  startToolHydration().catch((error) => console.error(error));
}

// Resolve the palette before the stylesheet paints, including on offline visits.
(() => {
  const root = document.documentElement;
  const system = matchMedia("(prefers-color-scheme: dark)");
  const key = "recipeBook:display";
  const prefs = { appearance: "system", reading: "medium", advance: true };
  try {
    const stored = JSON.parse(localStorage.getItem(key));
    if (["light", "dark"].includes(stored?.appearance)) prefs.appearance = stored.appearance;
    if (["small", "large", "xl"].includes(stored?.reading)) prefs.reading = stored.reading;
    if (stored?.advance === false) prefs.advance = false;
  } catch { /* Preferences still work for the current page. */ }
  function apply() {
    root.dataset.theme = prefs.appearance === "system" ? (system.matches ? "dark" : "light") : prefs.appearance;
    root.dataset.reading = prefs.reading;
  }
  apply();
  system.addEventListener("change", apply);

  document.addEventListener("DOMContentLoaded", () => {
    const get = id => document.getElementById(id);
    const quick = get("quick");
    const panel = get("display");
    const ja = () => RecipeBook.lang() === "ja";
    let registration;
    let failed = !("serviceWorker" in navigator && window.isSecureContext);
    function status() {
      const ready = !!navigator.serviceWorker?.controller;
      const offline = !navigator.onLine;
      const update = !!registration?.waiting && !!registration.active;
      const state = ready ? ["Recipes saved for offline use", "レシピをオフラインで利用できます"]
        : failed || offline ? ["Offline copy unavailable", "オフライン保存を利用できません"]
        : ["Saving recipes for offline use…", "レシピを保存中…"];
      const index = ja() ? 1 : 0;
      get("availability").textContent = (offline ? ["Offline · ", "オフライン · "][index] : "") + state[index];
      get("update-hint").hidden = !update;
      get("notice").textContent = update ? ["Update", "更新"][index] : offline ? ["Offline", "オフライン"][index] : "";
    }
    function translate() {
      for (const el of document.querySelectorAll("#quick [data-en], #display [data-en]")) {
        el.textContent = el.dataset[RecipeBook.lang()];
      }
      quick.setAttribute("aria-label", ja() ? "ショートカット" : "Shortcuts");
      get("close-display").setAttribute("aria-label", ja() ? "閉じる" : "Close");
      get("cook-size")?.setAttribute("aria-label", ja() ? "文字サイズと表示" : "Text size and display");
      status();
    }
    for (const name of Object.keys(prefs)) {
      const input = get(name);
      const field = input.type === "checkbox" ? "checked" : "value";
      input[field] = prefs[name];
      input.onchange = () => {
        prefs[name] = input[field];
        RecipeBook.write(key, prefs);
        apply();
      };
    }
    document.addEventListener("languageChanged", translate);
    translate();
    get("open-display").onclick = () => panel.showModal();
    if (get("cook-size")) get("cook-size").onclick = () => {
      panel.showModal();
      get("reading").focus();
    };
    for (const [button, selector] of [["jump-ingredients", ".title-ingredient"], ["jump-steps", ".title-instruction"]]) {
      const action = get(button);
      if (!action) continue;
      action.onclick = () => {
        const target = document.querySelector(".lang.active " + selector);
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: "start" });
      };
    }
    quick.hidden = false;
    for (const event of ["online", "offline", "pageshow"]) window.addEventListener(event, status);
    if (failed) return;
    navigator.serviceWorker.addEventListener("controllerchange", status);
    const worker = new URL("../sw.js", new URL(document.body.dataset.index, location.href));
    navigator.serviceWorker.register(worker).then(reg => {
      registration = reg;
      const watch = () => {
        const installing = reg.installing;
        installing?.addEventListener("statechange", () => {
          failed = installing.state === "redundant" && !reg.active;
          status();
        });
        status();
      };
      reg.addEventListener("updatefound", watch);
      watch();
      return navigator.serviceWorker.ready;
    }).then(reg => {
      status();
      // Cache displayed photos from the first uncontrolled navigation.
      if (performance.getEntriesByType("navigation")[0]?.workerStart) return;
      const urls = new Set(Array.from(document.querySelectorAll(".photo-link img"), img => img.currentSrc || img.src));
      if (urls.size) reg.active.postMessage([...urls]);
    }).catch(() => { failed = true; status(); });
  });
})();

document.addEventListener("DOMContentLoaded", () => {
  const { read, write, lang, catalog } = RecipeBook;
  const key = name => "recipeBook:" + document.body.dataset.index + ":" + name;
  function list(name) {
    const stored = read(key(name), []);
    return Array.isArray(stored) ? stored.filter(v => typeof v === "string") : [];
  }
  const current = location.pathname;
  const star = document.getElementById("favorite");
  if (star) {
    write(key("recent"), [current, ...list("recent").filter(url => url !== current)].slice(0, 5));
    const update = () => {
      const saved = list("favorites").includes(current);
      star.setAttribute("aria-pressed", String(saved));
      star.textContent = (saved ? "★ " : "☆ ") + (lang() === "ja" ? "お気に入り" : "Favorite");
    };
    star.addEventListener("click", () => {
      const urls = list("favorites");
      const next = urls.includes(current) ? urls.filter(url => url !== current) : [current, ...urls];
      if (!write(key("favorites"), next)) {
        window.alert(lang() === "ja" ? "保存できませんでした。" : "Unable to save on this device.");
      }
      update();
    });
    document.querySelector(".breadcrumb-inner").append(star);
    star.hidden = false;
    document.addEventListener("languageChanged", update);
    window.addEventListener("pageshow", update);
    window.addEventListener("storage", update);
    update();
    return;
  }

  async function render() {
    let recipes = [];
    if (list("recent").length || list("favorites").length) {
      try { recipes = await catalog(); } catch { return; }
    }
    const byUrl = new Map(recipes.map(recipe => [recipe.url, recipe]));
    document.querySelectorAll(".library").forEach(box => {
      const language = box.closest(".lang").dataset.lang;
      const ja = language === "ja";
      box.replaceChildren();
      for (const name of ["favorites", "recent"]) {
        const items = list(name).map(url => byUrl.get(url)).filter(Boolean);
        if (!items.length) continue;
        const details = document.createElement("details");
        const summary = document.createElement("summary");
        summary.textContent = name === "recent" ? (ja ? "最近見たレシピ" : "Recently viewed")
          : (ja ? "★ お気に入り" : "★ Favorites");
        details.append(summary);
        for (const recipe of items) {
          const link = document.createElement("a");
          link.href = recipe.url;
          link.textContent = recipe["title_" + language];
          details.append(link);
        }
        if (name === "recent") {
          const clear = document.createElement("button");
          clear.type = "button";
          clear.textContent = ja ? "履歴を消去" : "Clear history";
          clear.onclick = () => { write(key("recent"), []); render(); };
          details.append(clear);
        }
        box.append(details);
      }
      box.hidden = !box.childElementCount;
    });
  }
  window.addEventListener("pageshow", render);
  window.addEventListener("storage", render);
  render();
});

if ("serviceWorker" in navigator && window.isSecureContext) {
  const worker = new URL("../../sw.js", document.currentScript.src);
  navigator.serviceWorker.register(worker).then(() => navigator.serviceWorker.ready)
    .then(registration => {
      // Cache the first visit's displayed images, before the worker took control.
      if (performance.getEntriesByType("navigation")[0]?.workerStart) return;
      const urls = new Set(Array.from(document.querySelectorAll(".photo-link img"),
        image => image.currentSrc || image.src));
      if (urls.size) registration.active.postMessage([...urls]);
    }).catch(() => { /* Browsing remains available when service workers are disabled. */ });
}

document.addEventListener("DOMContentLoaded", () => {
  const dialog = document.getElementById("cook");
  const get = id => document.getElementById("cook-" + id);
  if (!dialog?.showModal) return;
  const wake = document.getElementById("wake-lock-toggle");
  const scale = document.getElementById("tools-factor");
  const steps = () => [...document.querySelectorAll(".lang.active [data-step]")];
  const key = "cook:" + location.pathname;
  let position = 0;
  let all = false;
  const label = (en, ja) => RecipeBook.lang() === "ja" ? ja : en;

  function render() {
    get("start").querySelector("span").textContent = label("Cook", "調理");
    if (!dialog.open) return;
    const items = steps();
    const step = items[position];
    const checked = step.querySelector("input").checked;
    get("name").textContent = document.querySelector(".lang.active h1").textContent;
    get("language").textContent = label("日本語", "EN");
    get("close").setAttribute("aria-label", label("Exit cooking", "調理を終了"));
    get("awake").disabled = wake.disabled;
    get("awake").setAttribute("aria-label", document.querySelector(".wake-lock-label").textContent);
    get("awake").setAttribute("aria-pressed", String(wake.checked));
    get("count").textContent = label("Step ", "手順 ") + (position + 1) + " / " + items.length;
    get("progress").max = items.length;
    get("progress").value = position + 1;
    get("step").textContent = step.textContent.trim();
    get("factor").textContent = scale.textContent;
    for (const id of ["less", "more"]) {
      const source = document.getElementById("scale-" + id);
      get(id).disabled = source.disabled;
      get(id).setAttribute("aria-label", source.ariaLabel || source.getAttribute("aria-label"));
    }
    const rows = [...document.querySelectorAll(".lang.active [data-ingredient]")];
    const ids = step.dataset.items.split(" ").filter(Boolean);
    const shown = all ? rows : ids.map(id => rows.find(row => row.dataset.ingredient === id)).filter(Boolean);
    get("items").hidden = !shown.length;
    get("list").replaceChildren();
    get("label").textContent = all ? label("All ingredients", "材料一覧")
      : label("For this step · recipe totals", "この手順の材料（全量）");
    for (const row of shown) {
      const name = document.createElement("dt");
      const amount = document.createElement("dd");
      name.textContent = row.querySelector(".column-left-ingredient").textContent.trim();
      amount.textContent = row.querySelector(".column-right-amount")?.textContent.trim() || "";
      const swap = document.querySelector('.lang.active .swap[data-for="' + row.dataset.ingredient + '"]');
      if (swap) {
        const note = swap.cloneNode(true);
        note.querySelector("summary").textContent = label("Substitute", "代用品");
        name.append(note);
      }
      get("list").append(name, amount);
    }
    get("all").textContent = all ? label("Back to step", "手順に戻る") : label("All ingredients", "材料一覧");
    get("check").textContent = checked ? label("Done ✓", "完了 ✓") : label("Mark done", "完了にする");
    get("check").setAttribute("aria-pressed", String(checked));
    get("prev").disabled = position === 0;
    get("prev").querySelector("span").textContent = label("Back", "前へ");
    get("next").querySelector("span").textContent = position === items.length - 1 ?
      label("Finish", "終了") : label("Next", "次へ");
  }

  function move(next) {
    const items = steps();
    if (!items[next]) return;
    position = next;
    all = false;
    RecipeBook.write(key, { id: items[next].dataset.step, time: Date.now(), revision: document.body.dataset.revision });
    render();
    get("content").scrollTop = 0;
  }
  get("start").hidden = false;
  get("start").onclick = () => {
    const saved = RecipeBook.read(key);
    const index = saved?.revision === document.body.dataset.revision && Date.now() - saved.time < 86400000
      ? steps().findIndex(el => el.dataset.step === saved.id) : -1;
    dialog.showModal();
    move(Math.max(index, 0));
  };
  get("prev").onclick = () => move(position - 1);
  get("next").onclick = () => {
    if (position < steps().length - 1) return move(position + 1);
    RecipeBook.write(key, null);
    dialog.close();
  };
  get("close").onclick = () => dialog.close();
  get("check").onclick = () => {
    const items = steps();
    const box = items[position].querySelector("input");
    box.click();
    if (box.checked && document.getElementById("advance").checked && position + 1 < items.length) {
      move(position + 1);
    } else {
      render();
    }
  };
  get("all").onclick = () => { all = !all; render(); };
  get("language").onclick = () => document.getElementById("toggle-btn").click();
  get("awake").onclick = () => { wake.click(); render(); };
  for (const action of ["less", "more"]) {
    get(action).onclick = () => { document.getElementById("scale-" + action).click(); render(); };
  }
  dialog.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") move(position - 1);
    if (event.key === "ArrowRight") move(position + 1);
  });
  let start;
  get("content").addEventListener("touchstart", event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  get("content").addEventListener("touchend", event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > 55 && Math.abs(dx) > 2 * Math.abs(end.clientY - start.clientY)) {
      move(position + (dx < 0 ? 1 : -1));
    }
    start = null;
  });
  const observer = new MutationObserver(render);
  for (const target of [scale, document.getElementById("recipe-tools-status")]) {
    observer.observe(target, { childList: true });
  }
  document.addEventListener("languageChanged", () => queueMicrotask(render));
  render();
});

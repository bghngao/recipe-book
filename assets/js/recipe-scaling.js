(() => {
  const fractions = ["", "⅛", "¼", "⅜", "½", "⅝", "¾", "⅞"];
  const validFactor = n => Number.isFinite(n) && n >= 0.5 && Number.isSafeInteger(n * 2);

  // Keep the original spelling at 1×. Only author-marked values reach this function.
  function scaleQuantity(base, factor) {
    if (!validFactor(factor)) throw new Error("Invalid scale");
    const glyph = fractions.indexOf(base);
    const ratio = base.match(/^(\d+)\/(\d+)$/);
    if (glyph > 0 || ratio) {
      let numerator = glyph > 0 ? glyph : Number(ratio[1]);
      let denominator = glyph > 0 ? 8 : Number(ratio[2]);
      if (!denominator || !numerator) throw new Error("Invalid fraction");
      if (factor === 1) return base;
      numerator *= factor * 2;
      denominator *= 2;
      const whole = Math.floor(numerator / denominator);
      const remainder = numerator % denominator;
      if (!remainder) return String(whole);
      const eighth = fractions[8 * remainder / denominator];
      if (eighth) return (whole || "") + eighth;
      let a = denominator, b = remainder;
      while (b) [a, b] = [b, a % b];
      return (whole ? whole + " " : "") + (remainder / a) + "/" + (denominator / a);
    }

    if (!/^\d+(\.\d+)?$/.test(base)) throw new Error("Invalid quantity");
    if (factor === 1) return base;
    const precision = (base.split(".")[1] || "").length + (Number.isInteger(factor) ? 0 : 1);
    const result = Number((Number(base) * factor).toFixed(precision));
    if (!base.includes(".") && result % 1 === 0.5) return (Math.floor(result) || "") + "½";
    return String(result);
  }

  if (typeof module !== "undefined") module.exports = { scaleQuantity };
  if (typeof document === "undefined") return;

  document.addEventListener("DOMContentLoaded", () => {
    const controls = document.getElementById("recipe-scale");
    if (!controls) return;
    const quantities = Array.from(document.querySelectorAll("main [data-qty]"));
    if (!quantities.length) return;
    const key = "recipeScale:" + window.location.pathname;
    const day = 24 * 60 * 60 * 1000;
    const japanese = () => document.documentElement.lang === "ja";
    const input = controls.querySelector("#scale-value");
    const less = controls.querySelector("#scale-less");
    const more = controls.querySelector("#scale-more");
    const hint = controls.querySelector("#scale-hint");
    const presets = controls.querySelectorAll('input[type="radio"]');
    const updateLabel = () => {
      input.ariaLabel = japanese() ? "レシピの倍率" : "Recipe multiplier";
      less.ariaLabel = japanese() ? "0.5倍減らす" : "Decrease by half a recipe";
      more.ariaLabel = japanese() ? "0.5倍増やす" : "Increase by half a recipe";
      hint.textContent = japanese() ? "0.5倍から0.5倍刻みで指定" : "Use 0.5× increments, starting at 0.5×.";
      controls.querySelector("legend").textContent = japanese() ? "分量" : "Recipe quantity";
    };
    let factor = 1;
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      const age = Date.now() - saved?.updatedAt;
      if (age >= 0 && age < day && validFactor(saved.factor)) factor = saved.factor;
    } catch {
      // Storage is optional. Scaling still works in private browsing.
    }

    function render() {
      const values = quantities.map(node => scaleQuantity(node.dataset.qty, factor));
      quantities.forEach((node, i) => {
        node.textContent = values[i];
        const unit = node.nextElementSibling;
        if (unit?.dataset.plural) {
          const [n, d = 1] = node.dataset.qty.split("/");
          const base = fractions.includes(n) ? fractions.indexOf(n) / 8 : Number(n) / d;
          unit.textContent = base * factor > 1 ? unit.dataset.plural : unit.dataset.singular;
        }
      });
      input.value = String(factor);
      const badge = document.getElementById("tools-factor");
      if (badge) badge.textContent = (factor === 0.5 ? "½" : factor) + "×";
      less.disabled = factor === 0.5;
      presets.forEach(radio => { radio.checked = Number(radio.value) === factor; });
    }

    function apply(next) {
      updateLabel();
      if (!validFactor(next)) {
        input.value = String(factor);
        hint.textContent = japanese()
          ? `0.5倍刻みで入力してください。現在は${factor}倍です。`
          : `Enter a multiple of 0.5. Still at ${factor}×.`;
        return;
      }
      if (next === factor) {
        input.value = String(factor);
        return;
      }
      if (document.querySelector(".recipe-progress-checkbox:checked") &&
          !window.confirm(japanese()
            ? "チェックはそのまま残ります。分量を変更しますか？"
            : "Change quantities? Checked items will stay checked.")) {
        render();
        return;
      }
      factor = next;
      render();
      try {
        localStorage.setItem(key, JSON.stringify({ factor, updatedAt: Date.now() }));
      } catch {
        // The current page retains the selection.
      }
    }

    controls.addEventListener("change", event => apply(Number(event.target.value)));
    less.addEventListener("click", () => apply(factor - 0.5));
    more.addEventListener("click", () => apply(factor + 0.5));
    input.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        event.preventDefault();
        apply(Number(input.value));
      }
    });

    document.addEventListener("languageChanged", updateLabel);
    updateLabel();
    render();
    controls.hidden = false;
  });
})();

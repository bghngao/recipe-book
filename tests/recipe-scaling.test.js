const core = require("node:fs").readFileSync(require.resolve("../assets/js/recipe-core"), "utf8") + "\n";
const assert = require("node:assert/strict");
const test = require("node:test");
const fs = require("node:fs");
const vm = require("node:vm");
const { scaleQuantity } = require("../assets/js/recipe-scaling");

test("fractions and decimals retain precision and original spelling at 1×", () => {
  for (const [base, half, double, triple] of [
    ["3", "1½", "6", "9"],
    ["1/4", "⅛", "½", "¾"],
    ["½", "¼", "1", "1½"],
    ["¾", "⅜", "1½", "2¼"],
    ["1/3", "1/6", "2/3", "1"],
    ["0.1", "0.05", "0.2", "0.3"],
    ["3.75", "1.875", "7.5", "11.25"]
  ]) {
    assert.deepEqual([0.5, 1, 2, 3].map(f => scaleQuantity(base, f)), [half, base, double, triple]);
  }
  assert.throws(() => scaleQuantity("1/0", 2));
  assert.throws(() => scaleQuantity("180°C", 2));
  assert.throws(() => scaleQuantity("10", -1));
});

function page({ saved, blocked, checked, confirm = false } = {}) {
  const listeners = {};
  const legend = {};
  const nodes = ["1/2", "100", "110", "1/2"].map(qty => ({ dataset: { qty } }));
  const unit = { dataset: { singular: "pack", plural: "packs" } };
  nodes[0].nextElementSibling = unit;
  const presets = ["0.5", "1", "2", "3"].map(value => ({ value }));
  const element = () => ({
    addEventListener(event, handler) { this[event] = handler; }
  });
  const input = element();
  const less = element();
  const more = element();
  const fields = { legend, "#scale-value": input, "#scale-less": less, "#scale-more": more, "#scale-hint": {} };
  const controls = {
    hidden: true,
    querySelector: selector => fields[selector],
    querySelectorAll: () => presets,
    addEventListener: (event, handler) => { listeners[event] = handler; }
  };
  const document = {
    documentElement: { lang: "en" },
    getElementById: () => controls,
    querySelectorAll: () => nodes,
    querySelector: () => checked,
    addEventListener: (event, handler) => { listeners[event] = handler; }
  };
  const localStorage = {
    getItem: () => {
      if (blocked) throw Error();
      return JSON.stringify(saved);
    },
    setItem: (key, value) => {
      if (blocked) throw Error();
      assert.equal(key, "recipeScale:/recipes/test/");
      saved = JSON.parse(value);
    }
  };
  vm.runInNewContext(core + fs.readFileSync(require.resolve("../assets/js/recipe-scaling"), "utf8"), {
    document, localStorage, window: { location: { pathname: "/recipes/test/" }, confirm: () => confirm }
  });
  listeners.DOMContentLoaded();
  assert.equal(controls.hidden, false);
  return {
    input, less, more,
    selected: () => presets.find(radio => radio.checked)?.value,
    change: value => listeners.change({ target: { value } }),
    texts: () => nodes.map(node => node.textContent),
    saved: () => saved,
    unit: () => unit.textContent,
    translate() {
      document.documentElement.lang = "ja";
      listeners.languageChanged();
      return legend.textContent;
    }
  };
}

test("both languages and range endpoints always scale from the original", () => {
  const recipe = page();
  recipe.change("2");
  assert.equal(recipe.translate(), "分量");
  assert.deepEqual(recipe.texts(), ["1", "200", "220", "1"]);
  recipe.change("3");
  assert.deepEqual(recipe.texts(), ["1½", "300", "330", "1½"]);
  assert.deepEqual(page({ saved: recipe.saved() }).texts(), recipe.texts());
  recipe.change("1");
  assert.deepEqual(recipe.texts(), ["1/2", "100", "110", "1/2"]);
});

test("expired or invalid scales, storage failures and cancelled changes are safe", () => {
  for (const saved of [{ factor: 3, updatedAt: 1 }, { factor: 1.25, updatedAt: Date.now() }]) {
    assert.deepEqual(page({ saved }).texts(), page().texts());
  }
  const blocked = page({ blocked: true });
  blocked.change("0.5");
  assert.equal(blocked.texts()[0], "¼");
  const checked = page({ checked: true });
  checked.change("2");
  assert.deepEqual(checked.texts(), page().texts());
});

test("confirmed changes use the scaled count for singular and plural units", () => {
  const recipe = page({ checked: true, confirm: true });
  recipe.change("2");
  assert.equal(recipe.texts()[0], "1");
  assert.equal(recipe.unit(), "pack");
  recipe.change("3");
  assert.equal(recipe.texts()[0], "1½");
  assert.equal(recipe.unit(), "packs");
  recipe.change("0.5");
  assert.equal(recipe.unit(), "pack");
});

test("half steps preserve fractions and decimal precision beyond the presets", () => {
  assert.equal(scaleQuantity("3", 1.5), "4½");
  assert.equal(scaleQuantity("1/4", 2.5), "⅝");
  assert.equal(scaleQuantity("¾", 3.5), "2⅝");
  assert.equal(scaleQuantity("1/3", 2.5), "5/6");
  assert.equal(scaleQuantity("3.75", 4.5), "16.875");
  assert.equal(scaleQuantity("0.1", 1.5), "0.15");
  for (const invalid of [0, 0.25, 1.2, Infinity, NaN, "2"]) {
    assert.throws(() => scaleQuantity("1", invalid), /Invalid scale/);
  }
});

test("typing, stepping, presets and storage share one multiplier", () => {
  const recipe = page();
  recipe.less.click();
  assert.equal(recipe.input.value, "0.5");
  assert.equal(recipe.less.disabled, true);
  recipe.more.click();
  recipe.more.click();
  assert.equal(recipe.input.value, "1.5");
  assert.equal(recipe.selected(), undefined);
  assert.equal(recipe.texts()[0], "¾");
  recipe.input.value = "4.5";
  recipe.input.keydown({ key: "Enter", preventDefault() {} });
  assert.equal(recipe.texts()[1], "450");
  assert.equal(page({ saved: recipe.saved() }).input.value, "4.5");
  for (const invalid of ["", "1.25", "-1", "0"]) {
    recipe.change(invalid);
    assert.equal(recipe.input.value, "4.5");
    assert.equal(recipe.saved().factor, 4.5);
  }
  recipe.change("2");
  assert.equal(recipe.input.value, "2");
  assert.equal(recipe.selected(), "2");
  recipe.translate();
  assert.equal(recipe.input.ariaLabel, "レシピの倍率");
});

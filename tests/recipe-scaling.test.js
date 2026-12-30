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
  const controls = {
    hidden: true,
    querySelector: selector => selector === "legend" ? legend : {},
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
  vm.runInNewContext(fs.readFileSync(require.resolve("../assets/js/recipe-scaling"), "utf8"), {
    document, localStorage, window: { location: { pathname: "/recipes/test/" }, confirm: () => confirm }
  });
  listeners.DOMContentLoaded();
  assert.equal(controls.hidden, false);
  return {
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
  for (const saved of [{ factor: 3, updatedAt: 1 }, { factor: 9, updatedAt: Date.now() }]) {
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

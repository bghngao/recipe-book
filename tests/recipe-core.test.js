const test = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
const source = fs.readFileSync(require.resolve("../assets/js/recipe-core"), "utf8");
const hour = 3600000;

test("changing either cooking control renews both 24-hour timers", () => {
  let time = hour;
  const data = new Map();
  const checks = [];
  const writes = [];
  const book = vm.runInNewContext(source + "\nRecipeBook", {
    Date: { now: () => time },
    window: { location: { pathname: "/test/" } },
    document: { addEventListener: (_, check) => checks.push(check) },
    localStorage: {
      getItem: key => data.get(key),
      setItem: (key, value) => { writes.push(key); data.set(key, value); },
      removeItem: key => data.delete(key)
    }
  });
  const expired = [];
  const scale = book.session("scale", () => expired.push("scale"));
  const progress = book.session("progress", () => expired.push("progress"));
  scale.save({ factor: 2 });
  time += 23 * hour;
  progress.save({ ingredient: { salt: true } });
  time += 2 * hour;
  checks.forEach(check => check());
  assert.equal(scale.load().factor, 2);
  writes.length = 0;
  scale.save({ factor: 3 });
  assert.deepEqual(writes.sort(), ["progress:/test/", "scale:/test/"]);
  time += 23 * hour;
  assert.equal(progress.load().ingredient.salt, true);
  time += hour;
  checks.forEach(check => check());
  assert.deepEqual(expired, ["scale", "progress"]);
  assert.equal(data.size, 0);
});

test("search and library share one request and can retry a failed request", async () => {
  let calls = 0;
  const book = vm.runInNewContext(source + "\nRecipeBook", {
    document: { body: { dataset: { index: "/assets/recipes.json" } } },
    fetch: async () => ({ ok: ++calls > 1, json: () => ["cake"] })
  });
  await assert.rejects(book.catalog());
  assert.equal(book.catalog(), book.catalog());
  assert.deepEqual(await book.catalog(), ["cake"]);
  assert.equal(calls, 2);
});

test("library lists keep existing keys and ignore malformed storage", () => {
  const data = new Map();
  const key = "recipeBook:/book/recipes.json:favorites";
  const book = vm.runInNewContext(source + "\nRecipeBook", {
    document: { body: { dataset: { index: "/book/recipes.json" } } },
    localStorage: {
      getItem: name => data.get(name),
      setItem: (name, value) => data.set(name, value)
    }
  });
  for (const value of ["broken", "{}", "null"]) {
    data.set(key, value);
    assert.equal(book.list("favorites").length, 0);
  }
  data.set(key, '["/bread/",null,42]');
  assert.deepEqual([...book.list("favorites")], ["/bread/"]);
  book.saveList("favorites", ["/cake/"]);
  assert.equal(data.get(key), '["/cake/"]');
});

test("resume and checklist use the same 24-hour boundary", () => {
  const now = 48 * hour;
  const book = vm.runInNewContext(source + "\nRecipeBook", { Date: { now: () => now } });
  assert.equal(book.fresh(now - 24 * hour + 1), true);
  for (const time of [now - 24 * hour, now + 1, String(now), null, undefined]) {
    assert.equal(book.fresh(time), false);
  }
});

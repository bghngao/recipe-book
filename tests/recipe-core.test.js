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
  const book = vm.runInNewContext(source + "\nRecipeBook", {
    Date: { now: () => time },
    window: { location: { pathname: "/test/" } },
    document: { addEventListener: (_, check) => checks.push(check) },
    localStorage: {
      getItem: key => data.get(key),
      setItem: (key, value) => data.set(key, value),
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
  scale.save({ factor: 3 });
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

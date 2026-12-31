const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { issueDraft } = require("../assets/js/recipe-submission");

const endpoint = "https://github.com/bghngao/recipe-book/issues/new";
const recipe = {
  endpoint, action: "new-recipe", name: "パン & jam #1", category: "dessert",
  text: "1 cup + ½ tsp\nMix &labels=urgent#test 🍓"
};

test("preserves bilingual text and keeps user input out of GitHub parameters", () => {
  const draft = issueDraft(recipe);
  const url = new URL(draft.url);
  assert.equal(draft.long, false);
  assert.equal(url.origin + url.pathname, endpoint);
  assert.deepEqual([...url.searchParams.keys()], ["template", "title", "body"]);
  assert.equal(url.searchParams.get("title"), "Add recipe — " + recipe.name);
  assert.equal(url.searchParams.get("body"), draft.body);
  assert.ok(draft.body.endsWith(recipe.text));
  assert.ok(!draft.body.includes("Recipe: /"));
});

test("switches to copy mode based on encoded length without losing any text", () => {
  const text = "ごま".repeat(150);
  const draft = issueDraft({ ...recipe, text });
  assert.equal(draft.long, true);
  assert.ok(draft.body.endsWith(text));
  const params = new URL(draft.url).searchParams;
  assert.equal(params.has("body"), false);
  assert.equal(params.get("template"), "new-recipe.md");
  assert.equal(params.get("title"), "Add recipe — " + recipe.name);
  assert.equal(issueDraft({ ...recipe, text: "a".repeat(text.length) }).long, false);
});

test("every action targets its own checked-in issue template", () => {
  for (const action of ["new-recipe", "add-photos", "edit-recipe", "correction"]) {
    const draft = issueDraft({
      ...recipe, action, recipe: action === "new-recipe" ? null : "/recipes/jam/",
      text: action === "add-photos" ? "" : recipe.text
    });
    const template = new URL(draft.url).searchParams.get("template");
    assert.equal(template, action + ".md");
    const file = path.join(__dirname, "../.github/ISSUE_TEMPLATE", template);
    assert.match(fs.readFileSync(file, "utf8"), /^---\r?\nname: .+/);
    if (action !== "new-recipe") assert.ok(draft.body.includes("Recipe: /recipes/jam/"));
    if (action === "add-photos") assert.match(draft.body, /Attach the recipe photos/);
  }
});

test("Japanese issue titles and photo prompts keep the published recipe path", () => {
  const draft = issueDraft({
    ...recipe, action: "add-photos", lang: "ja", text: "",
    recipe: "/recipe-book/recipes/jam/"
  });
  const params = new URL(draft.url).searchParams;
  assert.equal(params.get("title"), "写真を追加 — " + recipe.name);
  assert.equal(params.get("body"), [
    "## 写真を追加", recipe.name, "レシピ：/recipe-book/recipes/jam/",
    "カテゴリー：dessert", "", "ここに写真を添付してください。"
  ].join("\n"));
});

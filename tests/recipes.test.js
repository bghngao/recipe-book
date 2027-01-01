const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const recipesDirectory = path.join(__dirname, "..", "_recipes");
const recipeFiles = fs.readdirSync(recipesDirectory).filter(file => file.endsWith(".md"));

function readRecipe(file) {
  const content = fs.readFileSync(path.join(recipesDirectory, file), "utf8");
  const frontMatter = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  assert.ok(frontMatter, `${file} must have YAML front matter`);

  const scalar = key => {
    const match = frontMatter[1].match(new RegExp(`^${key}:\\s*(.+)$`, "m"));
    return match?.[1].trim() || "";
  };

  return { content, file, genre: scalar("genre"), order: Number(scalar("order")) };
}

test("every recipe has complete bilingual content", () => {
  recipeFiles.map(readRecipe).forEach(({ content, file }) => {
    assert.equal((content.match(/data-lang="en"/g) || []).length, 1, `${file} needs one English section`);
    assert.equal((content.match(/data-lang="ja"/g) || []).length, 1, `${file} needs one Japanese section`);
    assert.doesNotMatch(content, /^ingredients_(en|ja):|class="ingredient-quantity"/m, file);
    assert.match(content, /^ingredients:$/m, file);
    const rows = content.split(/^  - id: /m).slice(1);
    assert.ok(rows.length, file);
    const ids = rows.map(row => row.split(/\r?\n/)[0]);
    assert.equal(new Set(ids).size, rows.length, file);
    for (const lang of ["en", "ja"]) {
      const section = content.split(`data-lang="${lang}"`)[1].split('data-lang="')[0];
      assert.equal(section.split(`include recipe-photos.html lang="${lang}"`).length, 2, file);
      const shared = section.includes(`include recipe-sections.html lang="${lang}"`);
      const custom = section.includes(`include ingredients.html lang="${lang}"`);
      assert.notEqual(shared, custom, file);
      if (custom) assert.ok(section.includes(`include steps.html lang="${lang}"`), file);
      rows.forEach(row => assert.match(row, new RegExp(`^    name_${lang}: .+`, "m"), file));
    }
  });
});

test("recipe order values are positive and unique within each genre", () => {
  const recipesByGenre = new Map();
  recipeFiles.map(readRecipe).forEach(recipe => {
    if (!recipesByGenre.has(recipe.genre)) recipesByGenre.set(recipe.genre, []);
    recipesByGenre.get(recipe.genre).push(recipe);
  });

  recipesByGenre.forEach((recipes, genre) => {
    recipes.forEach(recipe => {
      assert.ok(Number.isInteger(recipe.order) && recipe.order > 0, `${recipe.file} needs a positive order`);
    });

    const orders = recipes.map(recipe => recipe.order);
    assert.equal(new Set(orders).size, orders.length, `${genre} recipe order values must be unique`);
  });
});

test("recipes use known categories and stable paired step IDs", () => {
  const genres = require("../_data/genres.json");
  recipeFiles.map(readRecipe).forEach(({ content, file, genre }) => {
    assert.ok(Object.hasOwn(genres, genre), file);
    const steps = content.split(/^  - step_id: /m).slice(1);
    assert.ok(steps.length || /^steps: \[\]$/m.test(content), file);
    const ids = steps.map(step => step.split(/\r?\n/)[0]);
    assert.equal(new Set(ids).size, ids.length, file);
    for (const step of steps) {
      assert.match(step, /^    en: .+$/m, file);
      assert.match(step, /^    ja: .+$/m, file);
    }
  });
});

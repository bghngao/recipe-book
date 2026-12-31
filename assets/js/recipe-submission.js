(() => {
  const actions = {
    "new-recipe": ["Add recipe", "レシピを追加", "Ingredients and instructions", "材料と作り方"],
    "add-photos": ["Add photos", "写真を追加", "Photo notes (optional)", "写真の説明（任意）"],
    "edit-recipe": ["Suggest an edit", "変更を提案", "What would you change?", "変更したい内容"],
    correction: ["Report a correction", "誤りを報告", "What is incorrect and how should it read?", "誤りと修正内容"]
  };
  const labels = {
    name: ["Recipe name", "レシピ名"], category: ["Category", "カテゴリー"],
    choose: ["Choose a category", "選択してください"], starters: ["Starters", "前菜"],
    soup: ["Soup", "スープ"], main: ["Main Dishes", "メイン料理"],
    dessert: ["Desserts", "デザート"], sauce: ["Sauces", "ソース"], drink: ["Drinks", "ドリンク"],
    close: ["Close", "閉じる"], continue: ["Continue to GitHub", "GitHub へ進む"],
    note: [
      "Sign in and attach photos on GitHub. Issues are public and reviewed before publication. Omit private details and location data.",
      "新しいタブで GitHub にログインし、写真があれば添付して公開 Issue を送信してください。個人情報や位置情報は含めないでください。レシピの掲載には確認が必要です。"
    ],
    long: [
      "This draft is too long for a link. Copy it, open GitHub, then replace the issue description with your pasted text.",
      "リンクに収まらないので、以下をコピーし、GitHub で Issue の本文を貼り替えてください。"
    ],
    copy: ["Copy draft", "下書きをコピー"], open: ["Open GitHub", "GitHub を開く"],
    back: ["Back to editing", "編集に戻る"], copied: ["Copied. Paste into the issue description.", "コピーしました。Issue の本文に貼り付けてください。"],
    manual: ["Select and copy the draft above manually.", "上の下書きを選択し、手動でコピーしてください。"],
    limit: ["Please keep the draft under 60,000 characters.", "下書きは60,000文字未満にしてください。"],
    required: ["Please enter text.", "内容を入力してください。"]
  };

  function issueDraft({ endpoint, action, name, category, text, recipe }) {
    const url = new URL(endpoint);
    url.searchParams.set("template", action + ".md");
    url.searchParams.set("title", actions[action][0] + " — " + name);
    const body = [
      "## " + actions[action][0], name,
      recipe ? "Recipe: " + recipe : null,
      "Category: " + category,
      "", text || "Attach the recipe photos here."
    ].filter(line => line !== null).join("\n");
    url.searchParams.set("body", body);
    // Measure the encoded URL, including multi-byte Japanese text.
    const long = url.href.length > 1800;
    if (long) url.searchParams.delete("body");
    return { url: url.href, body, long };
  }

  if (typeof module !== "undefined") module.exports = { issueDraft };
  if (typeof document === "undefined") return;

  const dialog = document.getElementById("submission");
  if (!dialog?.showModal) return;
  const form = dialog.querySelector("form");
  const field = id => dialog.querySelector("#submission-" + id);
  const name = field("name");
  const text = field("text");
  const drafts = new Map();
  let action;
  const language = () => document.documentElement.lang === "ja" ? 1 : 0;
  const label = key => labels[key][language()];
  const recipeName = () => language() ? dialog.dataset.ja : dialog.dataset.en;

  function edit() {
    field("long").hidden = true;
    form.hidden = false;
    field("status").textContent = "";
  }

  document.querySelectorAll("[data-submit-recipe]").forEach(link => {
    const kind = link.dataset.submitRecipe;
    if (!name) {
      const translate = () => { link.textContent = actions[kind][language()]; };
      translate();
      document.addEventListener("languageChanged", translate);
    }
    link.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      action = kind;
      edit();
      dialog.querySelectorAll("[data-label]").forEach(node => {
        node.textContent = label(node.dataset.label);
      });
      field("title").textContent = actions[action][language()];
      field("prompt").textContent = actions[action][2 + language()];
      field("close").setAttribute("aria-label", label("close"));
      if (!name) field("recipe").textContent = recipeName();
      text.required = action !== "add-photos";
      text.value = drafts.get(action) || "";
      text.setCustomValidity("");
      dialog.showModal();
    });
  });

  dialog.addEventListener("close", () => drafts.set(action, text.value));
  field("close").addEventListener("click", () => dialog.close());
  form.addEventListener("input", event => event.target.setCustomValidity(""));
  form.addEventListener("submit", event => {
    event.preventDefault();
    for (const input of [name, text]) {
      if (input?.required && !input.value.trim()) {
        input.setCustomValidity(label("required"));
        input.reportValidity();
        return;
      }
    }
    if (text.value.length >= 60000) {
      text.setCustomValidity(label("limit"));
      text.reportValidity();
      return;
    }
    const draft = issueDraft({
      endpoint: dialog.dataset.issueUrl,
      action, name: name ? name.value.trim() : recipeName(),
      category: name ? field("category").value : dialog.dataset.genre,
      text: text.value.trim(), recipe: name ? null : dialog.dataset.recipe
    });
    field("link").href = draft.url;
    if (!draft.long) {
      field("link").click();
      return;
    }
    form.hidden = true;
    field("body").value = draft.body;
    field("long").hidden = false;
    field("copy").focus();
  });

  field("back").addEventListener("click", () => {
    edit();
    text.focus();
  });
  field("copy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(field("body").value);
      field("status").textContent = label("copied");
    } catch {
      field("body").focus();
      field("body").select();
      field("status").textContent = label("manual");
    }
  });
})();

(() => {
  const actions = {
    "new-recipe": ["Add recipe", "レシピを追加", "Paste or type the whole recipe", "レシピ全文を入力・貼り付け"],
    "add-photos": ["Add photos", "写真を追加", "Photo notes (optional)", "写真の説明（任意）"]
  };
  const labels = {
    passphrase: ["Passphrase", "パスワード"],
    unlock: ["Unlock", "ロックを解除"],
    wrong: ["Incorrect passphrase. Try again.", "パスワードが違います。もう一度入力してください。"],
    unsupported: ["Use a secure browser connection to unlock.", "安全な接続（HTTPS）で開いてください。"],
    name: ["Title (defaults to first line)", "タイトル（省略時は先頭行）"], category: ["Category", "カテゴリー"],
    choose: ["Decide later", "あとで選ぶ"],
    close: ["Close", "閉じる"], continue: ["Review draft", "下書きを確認"],
    clear: ["Clear draft", "下書きを削除"],
    confirm: ["Delete this draft from this tab?", "このタブから下書きを削除しますか？"],
    saved: ["Draft saved in this tab.", "このタブに下書きを保存しました。"],
    unavailable: ["Keep this page open. Reloading may lose your draft.", "再読み込みすると下書きが消える場合があります。このページを開いたままにしてください。"],
    note: [
      "Issues are public as soon as you submit on GitHub. Anyone with a photo link may see it once uploaded. Remove private details and location data first.",
      "GitHub で送信した内容はすぐに公開されます。写真はアップロード時点からリンクを知る人が閲覧できます。個人情報や位置情報は事前に削除してください。"
    ],
    short: [
      "Copy the draft for personal use. To submit, check the text on GitHub and attach photos there.",
      "下書きをコピーできます。送信する場合は GitHub で本文を確認し、写真を添付してください。"
    ],
    long: [
      "This draft is too long for a link. Copy it, open GitHub, replace the issue description with the copied text and attach any photos.",
      "リンクに収まらないので、以下をコピーし、GitHub で Issue の本文を貼り替えてください。写真は GitHub で添付できます。"
    ],
    copy: ["Copy draft", "下書きをコピー"], open: ["Open GitHub", "GitHub を開く"],
    back: ["Back to editing", "編集に戻る"], copied: ["Copied. Paste into the issue description.", "コピーしました。Issue の本文に貼り付けてください。"],
    manual: ["Select and copy the draft above manually.", "上の下書きを選択し、手動でコピーしてください。"],
    limit: ["Please keep the draft under 60,000 characters.", "下書きは60,000文字未満にしてください。"],
    required: ["Please enter text.", "内容を入力してください。"]
  };

  function issueDraft({ endpoint, action, name, category, text, recipe, lang = "en" }) {
    const ja = lang === "ja";
    const heading = actions[action][ja ? 1 : 0];
    const url = new URL(endpoint);
    url.searchParams.set("template", action + ".md");
    url.searchParams.set("title", heading + " — " + name);
    const body = [
      "## " + heading, name,
      recipe ? (ja ? "レシピ：" : "Recipe: ") + recipe : null,
      (ja ? "カテゴリー：" : "Category: ") + category,
      "", text || (ja ? "ここに写真を添付してください。" : "Attach the recipe photos here.")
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
  const help = document.getElementById("add-help");
  if (!dialog?.showModal) {
    if (help) document.addEventListener("languageChanged", () => {
      document.querySelector("#add-recipe span").textContent = actions["new-recipe"][document.documentElement.lang === "ja" ? 1 : 0];
      help.textContent = document.documentElement.lang === "ja"
        ? "レシピの追加には、JavaScriptを有効にした最新のブラウザをご利用ください。"
        : "To add recipes, open in an up-to-date browser with JavaScript enabled.";
    });
    return;
  }
  const access = dialog.querySelector("#submission-access");
  const editor = dialog.querySelector("#submission-editor");
  const form = editor.querySelector("form");
  const field = id => dialog.querySelector("#submission-" + id);
  const name = field("name");
  const text = field("text");
  const drafts = new Map();
  let action;
  const language = () => document.documentElement.lang === "ja" ? 1 : 0;
  const label = key => labels[key][language()];
  const recipeName = () => language() ? dialog.dataset.ja : dialog.dataset.en;

  // Storage can be disabled or full. Always keep an in-page copy.
  const key = () => "recipe-draft:" + location.pathname + ":" + action;
  function restore() {
    let draft = drafts.get(action);
    field("storage").textContent = "";
    try {
      draft ??= JSON.parse(sessionStorage.getItem(key()));
    } catch {
      field("storage").textContent = label("unavailable");
    }
    if (name) {
      name.value = draft?.name || "";
      field("category").value = draft?.category || "";
      name.setCustomValidity("");
    }
    text.value = draft?.text || "";
    text.setCustomValidity("");
    field("clear").hidden = !draft?.text && !draft?.name && !draft?.category;
  }

  function save() {
    const draft = { text: text.value, name: name?.value, category: field("category")?.value };
    const empty = !draft.text && !draft.name && !draft.category;
    drafts.set(action, empty ? {} : draft);
    field("clear").hidden = empty;
    try {
      if (empty) sessionStorage.removeItem(key());
      else sessionStorage.setItem(key(), JSON.stringify(draft));
      const message = empty ? "" : label("saved");
      if (field("storage").textContent !== message) field("storage").textContent = message;
    } catch {
      field("storage").textContent = label("unavailable");
    }
  }

  function edit() {
    field("review").hidden = true;
    field("body").value = "";
    field("body").hidden = true;
    for (const id of ["preview-title", "preview-category", "preview-text"]) field(id).textContent = "";
    field("link").removeAttribute("href");
    form.hidden = false;
    field("status").textContent = "";
  }

  // A convenience prompt on public static pages. GitHub controls publishing.
  const password = field("passphrase");
  const unlock = access.querySelector("button");
  let attempt = 0;

  function lock() {
    attempt++;
    access.reset();
    password.value = "";
    unlock.disabled = false;
    field("error").textContent = "";
    access.hidden = false;
    editor.hidden = true;
    form.reset();
    edit();
  }

  dialog.addEventListener("close", lock);
  access.addEventListener("submit", async event => {
    event.preventDefault();
    if (unlock.disabled || access.hidden) return;
    const current = ++attempt;
    unlock.disabled = true;
    field("error").textContent = "";
    const encode = new TextEncoder();
    const bytes = encode.encode(password.value);
    password.value = "";
    try {
      const key = await crypto.subtle.importKey("raw", bytes, "PBKDF2", false, ["deriveBits"]);
      const bits = await crypto.subtle.deriveBits({
        name: "PBKDF2", hash: "SHA-256", iterations: 600000,
        salt: encode.encode(access.dataset.salt)
      }, key, 256);
      if (current !== attempt || !dialog.open) return;
      if (btoa(String.fromCharCode(...new Uint8Array(bits))) !== access.dataset.verifier) {
        field("error").textContent = label("wrong");
        password.focus();
        return;
      }
    } catch {
      if (current === attempt) field("error").textContent = label("unsupported");
      return;
    } finally {
      bytes.fill(0);
      if (current === attempt) unlock.disabled = false;
    }
    access.hidden = true;
    editor.hidden = false;
    restore();
    text.focus();
  });

  document.querySelectorAll("[data-submit-recipe]").forEach(button => {
    const kind = button.dataset.submitRecipe;
    const caption = button.querySelector("span") || button;
    const translate = () => { caption.textContent = actions[kind][language()]; };
    translate();
    document.addEventListener("languageChanged", translate);
    if (help) help.hidden = true;
    button.disabled = false;
    button.hidden = false;
    button.addEventListener("click", () => {
      action = kind;
      lock();
      dialog.querySelectorAll("[data-label]").forEach(node => {
        node.textContent = label(node.dataset.label);
      });
      field("title").textContent = actions[action][language()];
      field("prompt").textContent = actions[action][2 + language()];
      field("close").setAttribute("aria-label", label("close"));
      if (!name) field("recipe").textContent = recipeName();
      text.required = action !== "add-photos";
      dialog.querySelectorAll("option[data-en]").forEach(option => {
        option.textContent = language() ? option.dataset.ja : option.dataset.en;
      });
      dialog.showModal();
      password.focus();
    });
  });

  field("clear").addEventListener("click", () => {
    if (!window.confirm(label("confirm"))) return;
    form.reset();
    edit();
    save();
    name?.setCustomValidity("");
    text.setCustomValidity("");
    text.focus();
  });
  field("close").addEventListener("click", () => dialog.close());
  form.addEventListener("input", event => {
    event.target.setCustomValidity("");
    save();
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (editor.hidden || !dialog.open) return;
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
    const raw = text.value.trim();
    const first = raw.split(/\r?\n/, 1)[0];
    const title = name ? name.value.trim() || Array.from(first).slice(0, 100).join("") : recipeName();
    const content = name && title === first && raw.length > first.length ? raw.slice(first.length).trim() : raw;
    const category = name ? field("category").value || label("choose") : dialog.dataset.genre;
    field("preview-title").textContent = title;
    field("preview-category").textContent = name ? field("category").selectedOptions[0].textContent : "";
    field("preview-text").textContent = content;
    const draft = issueDraft({
      endpoint: dialog.dataset.issueUrl, lang: document.documentElement.lang,
      action, name: title, category, text: content, recipe: name ? null : dialog.dataset.recipe
    });
    field("link").href = draft.url;
    field("instructions").textContent = label(draft.long ? "long" : "short");
    form.hidden = true;
    field("body").value = draft.body;
    field("review").hidden = false;
    field("instructions").focus();
    dialog.scrollTop = 0;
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
      field("body").hidden = false;
      field("body").focus();
      field("body").select();
      field("status").textContent = label("manual");
    }
  });
})();

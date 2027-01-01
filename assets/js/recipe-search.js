/* =============================================================
   recipe-search.js
   Single live search bar for static Jekyll pages.
   Searches recipe titles and ingredient front matter in English/Japanese.
   ============================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("header-search");
  const searchResults = document.getElementById("header-search-results");

  if (!searchInput || !searchResults) return;

  let recipes;
  let loading = false;
  let pending = false;

  let currentLang = document.documentElement.lang || "en";

  const titleFor = (recipe, lang) =>
    lang === "ja"
      ? (recipe.title_ja || recipe.title_en || recipe.title)
      : (recipe.title_en || recipe.title_ja || recipe.title);

  const genres = JSON.parse(document.body.dataset.genres || "{}");
  const genreLabel = (genre, lang) => genres[genre]?.[lang] || genre || "";

  const normalise = value =>
    String(value || "").normalize("NFKC")
      .toLowerCase()
      .replace(/\(.*?\)/g, "")
      .replace(/（.*?）/g, "")
      .replace(/\s+/g, " ")
      .trim();

  const unique = values => Array.from(new Set(values.filter(Boolean)));

  const filters = document.getElementById("filters");
  const button = document.getElementById("filters-toggle");
  const toggle = document.getElementById("search-toggle");
  const row = document.getElementById("search-row");
  let options = {};
  let browsing = false;
  const active = () => Object.values(options).some(Boolean);
  const recipeMatches = query => {
    const terms = unique(normalise(query).split(/[\s,、]+/).filter(Boolean));
    if (query.trim() && !terms.length) return [];
    const favorites = options.favorite && RecipeBook.read("recipeBook:" + document.body.dataset.index + ":favorites", []);
    return recipes
      .filter(recipe => {
        if (options.genre && recipe.genre !== options.genre) return false;
        if (options.photo && !recipe.photo) return false;
        if (options.favorite && !(Array.isArray(favorites) && favorites.includes(recipe.url))) return false;
        if (options.prep === "unknown") return recipe.prep == null;
        return !options.prep || (Number.isFinite(recipe.prep) && recipe.prep <= Number(options.prep));
      })
      .map(recipe => {
        const titles = [recipe.title_en || recipe.title, recipe.title_ja].map(normalise);
        const ingredients = unique([...(recipe.ingredients_en || []), ...(recipe.ingredients_ja || [])]);
        const hits = new Set();
        let matched = 0;
        for (const term of terms) {
          const match = ingredients.filter(item => normalise(item).includes(term) ||
            item.normalize("NFKC").toLowerCase().includes(term));
          if (!match.length && !titles.some(title => title.includes(term))) return null;
          if (match.length) matched++;
          match.forEach(item => hits.add(item));
        }
        return { recipe, titleHit: terms.length > 0 && titles.some(t => t.includes(normalise(query))),
          matched, ingredientHits: [...hits].slice(0, 3) };
      })
      .filter(Boolean)
      .sort((a, b) => {
        if (options.order === "new") {
          const order = (b.recipe.added || "").localeCompare(a.recipe.added || "");
          if (order) return order;
        }
        if (!options.order) {
          if (terms.length > 1 && a.matched !== b.matched) return b.matched - a.matched;
          if (a.titleHit !== b.titleHit) return a.titleHit ? -1 : 1;
        }
        return titleFor(a.recipe, currentLang).localeCompare(titleFor(b.recipe, currentLang), currentLang);
      });
  };

  const hideResults = () => {
    pending = false;
    searchResults.hidden = true;
    searchInput.setAttribute("aria-expanded", "false");
  };

  const showResults = matches => {
    searchResults.innerHTML = "";

    if (matches.length === 0) {
      const li = document.createElement("li");
      li.className = "header-search-no-results";
      li.setAttribute("role", "option");
      li.setAttribute("aria-disabled", "true");
      li.textContent = currentLang === "ja"
        ? "レシピまたは材料が見つかりませんでした"
        : "No recipes or ingredients found";
      searchResults.appendChild(li);
    } else {
      matches.forEach(({ recipe, titleHit, ingredientHits }) => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = recipe.url;
        li.setAttribute("role", "presentation");
        a.setAttribute("role", "option");
        a.setAttribute("aria-selected", "false");

        const left = document.createElement("span");
        left.className = "search-result-main";

        const name = document.createElement("span");
        name.className = "search-result-title";
        name.textContent = titleFor(recipe, currentLang);
        left.appendChild(name);

        if (ingredientHits.length > 0) {
          const chips = document.createElement("span");
          chips.className = "search-result-chips";

          ingredientHits.forEach(ingredient => {
            const chip = document.createElement("span");
            chip.className = "ingredient-match-chip";
            chip.textContent = ingredient;
            chips.appendChild(chip);
          });

          left.appendChild(chips);
        } else if (titleHit) {
          const chip = document.createElement("span");
          chip.className = "recipe-title-match-chip";
          chip.textContent = currentLang === "ja" ? "レシピ名" : "Recipe name";
          left.appendChild(chip);
        }

        const genre = document.createElement("span");
        genre.className = "search-result-genre";
        genre.textContent = genreLabel(recipe.genre, currentLang);

        a.appendChild(left);
        a.appendChild(genre);
        li.appendChild(a);
        searchResults.appendChild(li);
      });
    }

    searchResults.hidden = false;
    searchInput.setAttribute("aria-expanded", "true");
  };

  const runSearch = query => {
    const q = query.trim();
    if (!q && !active() && !browsing) {
      hideResults();
      return;
    }

    if (recipes) return showResults(recipeMatches(q));
    pending = true;
    if (loading) return;
    loading = true;
    RecipeBook.catalog().then(data => {
      loading = false;
      recipes = data;
      if (pending) runSearch(searchInput.value);
    }).catch(() => {
      loading = false;
      if (!pending) return;
      showResults([]);
      searchResults.firstElementChild.textContent = currentLang === "ja"
        ? "検索を利用できません。再試行してください。" : "Search unavailable. Try again.";
    });
  };

  searchInput.addEventListener("input", e => runSearch(e.target.value));

  searchInput.addEventListener("focus", () => {
    if (searchInput.value.trim() || active()) runSearch(searchInput.value);
  });

  if (filters) {
    const setPanel = open => {
      filters.hidden = !open;
      button.setAttribute("aria-expanded", String(open));
      if (open) hideResults();
    };
    const translate = () => {
      const ja = RecipeBook.lang() === "ja";
      button.setAttribute("aria-label", ja ? "絞り込み" : "Filters");
      filters.querySelectorAll("[data-en]").forEach(el => el.textContent = ja ? el.dataset.ja : el.dataset.en);
      if (toggle) {
        toggle.setAttribute("aria-label", ja ? "検索" : "Search");
        document.getElementById("go-home").setAttribute("aria-label", ja ? "ホーム" : "Home");
      } else {
        document.querySelector(".book-title span").textContent = ja ? "料理本" : "Recipe Book";
      }
    };
    translate();
    document.addEventListener("languageChanged", translate);
    toggle?.addEventListener("click", () => {
      row.hidden = !row.hidden;
      toggle.setAttribute("aria-expanded", String(!row.hidden));
      if (!row.hidden) searchInput.focus();
      else { hideResults(); setPanel(false); }
    });
    document.getElementById("jump-search")?.addEventListener("click", () => searchInput.focus());
    document.getElementById("jump-favorites")?.addEventListener("click", () => {
      searchInput.value = "";
      filters.reset();
      filters.elements.favorite.checked = true;
      filters.requestSubmit();
    });
    button.addEventListener("click", () => setPanel(filters.hidden));
    filters.addEventListener("submit", event => {
      event.preventDefault();
      options = Object.fromEntries(new FormData(filters));
      button.classList.toggle("filtered", active());
      browsing = true;
      setPanel(false);
      runSearch(searchInput.value);
    });
    filters.addEventListener("reset", () => {
      options = {};
      browsing = false;
      button.classList.remove("filtered");
      setPanel(false);
      runSearch(searchInput.value);
    });
    searchInput.addEventListener("focus", () => setPanel(false));
    document.addEventListener("click", e => {
      if (!row.contains(e.target)) setPanel(false);
    });
    document.addEventListener("keydown", e => {
      if (e.key !== "Escape" || filters.hidden) return;
      setPanel(false);
      button.focus();
    });
  }

  const handleSearchKeydown = e => {
    if (e.key === "Escape") {
      browsing = false;
      searchInput.value = "";
      searchInput.focus();
      hideResults();
      return;
    }

    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    if (searchResults.hidden) return;

    const links = Array.from(searchResults.querySelectorAll("a"));
    if (!links.length) return;

    const focusedIndex = links.indexOf(document.activeElement);

    if (e.key === "ArrowDown") {
      e.preventDefault();
      const nextIndex = focusedIndex === -1 ? 0 : (focusedIndex + 1) % links.length;
      links[nextIndex].focus();
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      const nextIndex = focusedIndex === -1
        ? links.length - 1
        : (focusedIndex - 1 + links.length) % links.length;
      links[nextIndex].focus();
    }
  };

  searchInput.addEventListener("keydown", handleSearchKeydown);
  searchResults.addEventListener("keydown", handleSearchKeydown);

  document.addEventListener("click", e => {
    if (!document.getElementById("quick")?.contains(e.target) && !toggle?.contains(e.target) && !row?.contains(e.target) && !searchInput.contains(e.target) && !searchResults.contains(e.target)) {
      hideResults();
    }
  });

  document.addEventListener("languageChanged", e => {
    currentLang = e.detail.lang;
    searchInput.placeholder = currentLang === "ja"
      ? "レシピ名または材料で検索"
      : "Search recipes or ingredients";
    searchInput.setAttribute("aria-label", searchInput.placeholder);

    if (searchInput.value.trim() || active()) runSearch(searchInput.value);
  });
});

// Shared by the standalone page scripts. Storage is optional in private browsing.
const RecipeBook = (() => {
  const day = 86400000;
  const lang = () => document.documentElement.lang === "ja" ? "ja" : "en";
  function read(key, fallback = null) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  }
  function write(key, value) {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch { return false; }
  }

  const listKey = name => "recipeBook:" + document.body.dataset.index + ":" + name;
  function list(name) {
    const stored = read(listKey(name));
    return Array.isArray(stored) ? stored.filter(url => typeof url === "string") : [];
  }
  const saveList = (name, urls) => write(listKey(name), urls);
  const fresh = time => {
    const age = Date.now() - time;
    return Number.isFinite(time) && age >= 0 && age < day;
  };

  // Keep timers local to this tab. Never delete a fresher save from another tab.
  const sessions = [];
  function session(prefix, onExpire) {
    const key = prefix + ":" + window.location.pathname;
    let timer, timestamp;
    function check() {
      if (!timestamp) return;
      if (fresh(timestamp)) return;
      if (read(key)?.updatedAt === timestamp) write(key, null);
      timestamp = null;
      onExpire();
    }
    function schedule(time) {
      if (timer) window.clearTimeout(timer);
      timestamp = time;
      if (time && window.setTimeout) timer = window.setTimeout(check, Math.max(0, time + day - Date.now()));
    }
    document.addEventListener("visibilitychange", check);
    sessions.push((time, changedKey) => {
      if (!timestamp || key === changedKey) return;
      const stored = read(key);
      if (stored?.updatedAt === timestamp) write(key, { ...stored, updatedAt: time });
      schedule(time);
    });
    return {
      load() {
        const value = read(key);
        if (!value) return null;
        if (!fresh(value.updatedAt)) {
          write(key, null);
          return null;
        }
        schedule(value.updatedAt);
        return value;
      },
      save(data) {
        const updatedAt = Date.now();
        sessions.forEach(refresh => refresh(updatedAt, key));
        schedule(updatedAt);
        write(key, { ...data, updatedAt });
      },
      reset() { schedule(null); write(key, null); }
    };
  }
  let request;
  function catalog() {
    request ??= fetch(document.body.dataset.index).then(response => {
      if (!response.ok) throw Error("Recipe index unavailable");
      return response.json();
    }).catch(error => {
      request = null;
      throw error;
    });
    return request;
  }
  return { read, write, list, saveList, fresh, session, lang, catalog };
})();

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

  // Keep timers local to this tab. Never delete a fresher save from another tab.
  const sessions = [];
  function session(prefix, onExpire) {
    const key = prefix + ":" + window.location.pathname;
    let timer, timestamp;
    function check() {
      if (!timestamp) return;
      const remaining = timestamp + day - Date.now();
      if (remaining > 0 && remaining <= day) return;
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
    sessions.push(time => {
      if (!timestamp) return;
      const stored = read(key);
      if (stored?.updatedAt === timestamp) write(key, { ...stored, updatedAt: time });
      schedule(time);
    });
    return {
      load() {
        const value = read(key);
        if (!value) return null;
        const age = Date.now() - value.updatedAt;
        if (!Number.isFinite(value.updatedAt) || age < 0 || age >= day) {
          write(key, null);
          return null;
        }
        schedule(value.updatedAt);
        return value;
      },
      save(data) {
        const updatedAt = Date.now();
        sessions.forEach(refresh => refresh(updatedAt));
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
  return { read, write, session, lang, catalog };
})();

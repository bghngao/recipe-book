---
layout: null
---
// Generated at build time. Keep each release's HTML, scripts and data together.
const prefix = "recipe-book:" + self.registration.scope;
const images = prefix + "photos";
const version = prefix + "{{ site.time | date: '%s' }}";
const root = self.registration.scope;
const absolute = path => new URL(path, root).href;
const pages = new Set([
  root,
  {% for recipe in site.recipes %}absolute({{ recipe.url | relative_url | jsonify }}),
  {% endfor %}
]);
const shell = new Set([
  ...pages, absolute("manifest.webmanifest"), absolute("assets/recipes.json"),
  absolute("assets/css/style.css"), absolute("assets/images/icon-192.png"),
  absolute("assets/images/icon-512.png"),
  {% for file in site.static_files %}{% if file.path contains '/assets/js/' %}absolute({{ file.path | relative_url | jsonify }}),
  {% endif %}{% endfor %}
]);

self.addEventListener("install", event => {
  event.waitUntil(caches.open(version).then(cache =>
    cache.addAll([...shell].map(url => new Request(url, { cache: "reload" })))));
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(prefix) && key !== version && key !== images)
      .map(key => caches.delete(key)));
    const cache = await caches.open(images);
    for (const request of await cache.keys()) {
      if (!photos.has(request.url)) await cache.delete(request);
    }
    await self.clients.claim();
  })());
});

// Only cache known public recipe photos. Never cache GitHub requests or form data.
const photos = new Set([
  {% for recipe in site.recipes %}{% assign slug = recipe.url | split: "/" | last %}
    {% for photo in recipe.photos %}{% assign variants = "file,display,thumb" | split: "," %}
      {% for key in variants %}{% if photo[key] %}absolute("assets/images/recipes/{{ slug }}/{{ photo[key] }}"),
      {% endif %}{% endfor %}
    {% endfor %}
  {% endfor %}
]);
async function cached(url) {
  if (shell.has(url)) {
    const cache = await caches.open(version);
    return await cache.match(url) || fetch(url);
  }
  const cache = await caches.open(images);
  try {
    const response = await fetch(url);
    if (response.ok) {
      try { await cache.put(url, response.clone()); } catch { /* Cache quota exceeded. */ }
    }
    return response;
  } catch (error) {
    const saved = await cache.match(url);
    if (saved) return saved;
    throw error;
  }
}

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (event.request.mode === "navigate") url.search = "";
  if (shell.has(url.href) || photos.has(url.href)) {
    event.respondWith(cached(url.href).catch(() => fetch(event.request)));
  }
});

self.addEventListener("message", event => {
  if (!Array.isArray(event.data)) return;
  event.waitUntil(Promise.allSettled(event.data.filter(url => photos.has(url)).map(cached)));
});

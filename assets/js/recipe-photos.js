document.addEventListener("DOMContentLoaded", () => {
  // Both translations use the same photo order. Keep the selected slide on
  // language changes and skip unavailable files in both views.
  const galleries = Array.from(document.querySelectorAll(".recipe-photos"), root => ({
    root,
    stage: root.querySelector(".photo-stage"),
    links: Array.from(root.querySelectorAll(".photo-link")),
    nav: root.querySelector(".photo-nav"),
    dialog: root.querySelector("dialog")
  }));
  if (!galleries.length) return;
  let current = 0;

  function show(index) {
    const count = galleries[0].links.length;
    if (count) current = (index + count) % count;
    for (const { root, links, nav, dialog } of galleries) {
      if (!count) {
        if (dialog.open) dialog.close();
        root.hidden = true;
        continue;
      }
      const link = links[current];
      const restoreFocus = links.includes(document.activeElement) ||
        (count === 1 && nav?.contains(document.activeElement));
      links.forEach(item => { item.hidden = item !== link; });
      if (!link.firstElementChild) {
        const image = new Image();
        image.alt = link.dataset.alt;
        image.draggable = false;
        link.append(image);
        image.src = link.href;
      }
      if (nav) {
        nav.hidden = count < 2;
        nav.querySelector("output").textContent = (current + 1) + " / " + count;
      }
      if (restoreFocus) link.focus({ preventScroll: true });
    }
  }

  function unavailable(link) {
    if (!link) return;
    const index = galleries[0].links.findIndex(item => item.href === link.href);
    if (index < 0) return;
    for (const { links } of galleries) links.splice(index, 1)[0].remove();
    show(index < current ? current - 1 : current);
  }

  for (const { root, stage, links, dialog } of galleries) {
    const canEnlarge = typeof dialog.showModal === "function";
    stage.addEventListener("error", event => {
      if (event.target instanceof HTMLImageElement) unavailable(event.target.parentElement);
    }, true);
    root.addEventListener("keydown", event => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        show(current + (event.key === "ArrowLeft" ? -1 : 1));
      }
    });
    let start;
    let swiped = false;
    stage.addEventListener("pointerdown", event => {
      swiped = false;
      start = event.isPrimary && event.target.closest(".photo-link") ? event : null;
    });
    stage.addEventListener("pointercancel", () => { start = null; });
    stage.addEventListener("pointerup", event => {
      if (event.pointerId !== start?.pointerId || links.length < 2) return;
      const dx = event.clientX - start.clientX;
      const dy = event.clientY - start.clientY;
      start = null;
      if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
        swiped = true;
        show(current + (dx < 0 ? 1 : -1));
      }
    });
    stage.addEventListener("click", event => {
      const button = event.target.closest("[data-direction]");
      if (button) return show(current + Number(button.dataset.direction));
      if (!event.target.closest(".photo-link")) return;
      if (swiped && event.detail) {
        event.preventDefault();
        return;
      }
      if (!canEnlarge || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      if (dialog.open) return dialog.close();
      dialog.append(stage);
      dialog.showModal();
    });
    if (canEnlarge) {
      links.forEach(link => link.setAttribute("aria-haspopup", "dialog"));
      dialog.querySelector("button").addEventListener("click", () => dialog.close());
      dialog.addEventListener("close", () => {
        root.prepend(stage);
        links[current]?.focus({ preventScroll: true });
      });
    }
  }
  show(0);
  // A cached failure can precede DOMContentLoaded.
  const cover = galleries[0].links[0].firstElementChild;
  if (cover.complete && !cover.naturalWidth) unavailable(cover.parentElement);
});

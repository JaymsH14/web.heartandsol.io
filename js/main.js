/**
 * Page behavior: renders the catalog, wires store links, image fallbacks and the mobile menu.
 * Reads the global CATALOG defined in catalog.js.
 */

const REDUCED_MOTION = matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Build an element with a class and optional text. */
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

/** Build a link. */
function link(href, className, text) {
  const a = el("a", className, text);
  a.href = href;
  return a;
}

/** Build a lazy-loaded image. */
function image(src, alt) {
  const img = el("img");
  img.src = src;
  img.alt = alt;
  img.loading = "lazy";
  return img;
}

/** Replace a broken image with a labeled placeholder tile, or remove it if marked optional. */
function showPlaceholder(img) {
  if (img.hasAttribute("data-hide-if-missing")) {
    img.remove();
    return;
  }
  const tile = el("div", `ph ${img.className}`.trim());
  tile.setAttribute("role", "img");
  tile.setAttribute("aria-label", img.alt);
  tile.append(el("span", "ph-label", img.alt || "Image"), el("span", "ph-path", img.getAttribute("src")));
  img.replaceWith(tile);
}

/** Watch every image, including ones that already failed before this ran. */
function watchImages() {
  document.querySelectorAll("img").forEach((img) => {
    if (img.complete && img.naturalWidth === 0) showPlaceholder(img);
    else img.addEventListener("error", () => showPlaceholder(img), { once: true });
  });
}

/** Point [data-store-link] at the store, or at a named link from CATALOG.links. */
function wireStoreLinks() {
  document.querySelectorAll("[data-store-link]").forEach((a) => {
    const key = a.dataset.storeLink;
    a.href = (key && CATALOG.links[key]) || CATALOG.storeUrl;
  });
}

/** Casual-copy deterrent for images: block right-click-save and drag-to-save.
 * Not real protection; anything shown in a browser can still be captured. */
function protectImages() {
  const block = (e) => { if (e.target.closest("img")) e.preventDefault(); };
  document.addEventListener("contextmenu", block);
  document.addEventListener("dragstart", block);
}

/** Category tiles near the top of the page. */
/** Tile image area: the design, with an optional photo on top that fades to reveal the design on hover. */
function tileMedia(card, design, photo, alt) {
  const media = el("div", "tile-media");
  media.append(image(design, alt));
  if (photo) {
    const top = image(photo, alt);
    top.className = "product-photo";
    top.setAttribute("data-hide-if-missing", "");
    media.append(top);
    card.classList.add("has-photo");
  }
  return media;
}

function renderCategoryTiles(categories) {
  document.getElementById("cat-tiles").append(
    ...categories.filter((c) => !c.hidden).map((c) => {
      const tile = link(c.url, `cat-tile cat-${c.id}`);
      tile.append(tileMedia(tile, c.image, c.photo, c.name), el("span", "cat-name", c.name), el("span", "cat-shop", "Shop now"));
      return tile;
    })
  );
}

/** One product card: the model photo, swapping to the design artwork on hover. */
function productCard(product) {
  const card = link(product.url, "product");
  card.append(tileMedia(card, product.image, product.photo, product.name), el("span", "product-name", product.name));
  if (product.price) card.append(el("span", "product-price", product.price));
  return card;
}

/** Featured: one tab and one product panel per category. */
function renderFeatured(categories) {
  const tabs = document.getElementById("featured-tabs");
  const panels = document.getElementById("featured-panels");

  categories.filter((c) => !c.hidden).forEach((c, i) => {
    const tab = el("button", "tab", c.name);
    tab.type = "button";
    tab.id = `tab-${c.id}`;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", `panel-${c.id}`);
    tab.setAttribute("aria-selected", String(i === 0));

    const panel = el("div", "tab-panel");
    panel.id = `panel-${c.id}`;
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", tab.id);
    panel.hidden = i !== 0;

    const grid = el("div", "product-grid");
    grid.append(...c.products.map(productCard));
    panel.append(grid, link(c.url, "btn btn-outline", `Shop all ${c.name.toLowerCase()}`));

    tab.addEventListener("click", () => selectTab(tabs, panels, tab));
    tabs.append(tab);
    panels.append(panel);
  });
}

/** Show the panel for the clicked tab. */
function selectTab(tabs, panels, active) {
  tabs.querySelectorAll(".tab").forEach((t) => t.setAttribute("aria-selected", String(t === active)));
  panels.querySelectorAll(".tab-panel").forEach((p) => {
    p.hidden = p.id !== active.getAttribute("aria-controls");
  });
}

/** Horizontal strip of state cards; hovering a card cycles through that state's designs. */
function renderStatesCollection() {
  const strip = document.getElementById("states-strip");
  const canHover = matchMedia("(hover: hover)").matches;
  (CATALOG.states || []).forEach((state) => {
    const card = link(state.url || CATALOG.storeUrl, "state-card");
    const img = image(state.designs[0], `${state.name} state design`);
    img.loading = "eager"; // absolutely-positioned in the ratio box; lazy-load never triggers
    const art = el("span", "state-art");
    art.append(img);
    card.append(art, el("span", "state-name", state.name));
    if (!REDUCED_MOTION && canHover && state.designs.length > 1) {
      let timer = null;
      let i = 0;
      state.designs.forEach((src) => { new Image().src = src; });  // preload for smooth cycling
      card.addEventListener("pointerenter", () => {
        timer = setInterval(() => {
          i = (i + 1) % state.designs.length;
          img.src = state.designs[i];
        }, 900);
      });
      card.addEventListener("pointerleave", () => {
        clearInterval(timer);
        i = 0;
        img.src = state.designs[0];
      });
    }
    strip.append(card);
  });
}

/** Footer: shop links from categories, social links (blank ones skipped), year. */
function renderFooter(catalog) {
  document.getElementById("footer-shop").append(
    ...catalog.categories.filter((c) => !c.hidden).map((c) => link(c.url, "", c.name))
  );
  document.getElementById("year").textContent = new Date().getFullYear();
}

/** Simple line icons for each social network (24x24, drawn in currentColor). */
const SOCIAL_ICONS = {
  instagram: {
    label: "Instagram",
    svg: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none"/>',
  },
  facebook: {
    label: "Facebook",
    svg: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.2h-1.6c-1.3 0-2 .8-2 2V21M9.5 13h5.5"/>',
  },
  pinterest: {
    label: "Pinterest",
    svg: '<circle cx="12" cy="12" r="9"/><path d="M11.2 20.5l1.9-8"/><path d="M9.6 14.6C8.8 14 8.4 13 8.4 12c0-2.4 2-4.3 4.6-4.3 2.4 0 4.1 1.6 4.1 3.9 0 2.6-1.5 4.4-3.5 4.4-.9 0-1.6-.4-1.9-1"/>',
  },
  tiktok: {
    label: "TikTok",
    svg: '<circle cx="12" cy="12" r="9"/><path d="M12.8 6.8v7.4a2.4 2.4 0 1 1-2.4-2.4"/><path d="M12.8 6.8c.3 1.7 1.5 2.9 3.4 3.1"/>',
  },
};

/** Render a row of social icon links into each [data-social] container; blank networks are skipped. */
function renderSocial(social) {
  const entries = Object.entries(social).filter(([key, url]) => url && SOCIAL_ICONS[key]);
  document.querySelectorAll("[data-social]").forEach((box) => {
    entries.forEach(([key, url]) => {
      const a = link(url, "social-link");
      a.target = "_blank";
      a.rel = "noopener";
      a.setAttribute("aria-label", `Heart & Sol on ${SOCIAL_ICONS[key].label}`);
      a.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${SOCIAL_ICONS[key].svg}</svg>`;
      box.append(a);
    });
  });
}

/**
 * Background clips: play only while on screen, fade in once playing, and
 * disappear if the file is missing. Skipped entirely for reduced motion.
 */
function wireVideos() {
  const videos = document.querySelectorAll("video");
  if (REDUCED_MOTION) {
    videos.forEach((v) => v.remove());
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) target.play().catch(() => {});
      else target.pause();
    });
  });
  videos.forEach((v) => {
    v.addEventListener("error", () => v.remove(), { once: true });
    v.addEventListener("playing", () => v.classList.add("is-playing"), { once: true });
    observer.observe(v);
  });
}

/** Arrow buttons that page a horizontal strip left or right, disabled at either end. */
function wireStripButtons() {
  const buttons = document.querySelectorAll("[data-strip]");
  const strips = new Set([...buttons].map((b) => document.getElementById(b.dataset.strip)));

  const update = (strip) => {
    const max = strip.scrollWidth - strip.clientWidth - 2;
    buttons.forEach((b) => {
      if (b.dataset.strip !== strip.id) return;
      b.disabled = b.dataset.dir === "-1" ? strip.scrollLeft <= 2 : strip.scrollLeft >= max;
    });
  };

  buttons.forEach((b) => {
    b.addEventListener("click", () => {
      const strip = document.getElementById(b.dataset.strip);
      strip.scrollBy({ left: Number(b.dataset.dir) * strip.clientWidth * 0.8, behavior: REDUCED_MOTION ? "auto" : "smooth" });
    });
  });
  strips.forEach((strip) => {
    strip.addEventListener("scroll", () => update(strip), { passive: true });
    addEventListener("resize", () => update(strip));
    update(strip);
  });
}

/** Fade sections in as they scroll into view, staggering items that share a parent. */
function wireReveals() {
  if (REDUCED_MOTION) return;
  const targets = document.querySelectorAll(
    ".row-head, .cat-tile, .feature, .state-card, .product, .coll, .story-media, .story-copy, .banner-text"
  );
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      target.classList.add("is-visible");
      observer.unobserve(target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  targets.forEach((t) => {
    t.style.setProperty("--i", Math.min([...t.parentElement.children].indexOf(t), 6));
    t.classList.add("reveal");
    observer.observe(t);
  });
}

/** Tilt the hero prints a few degrees toward the pointer. */
function wireTilt() {
  if (REDUCED_MOTION || !matchMedia("(hover: hover)").matches) return;
  document.querySelectorAll(".hero-tile").forEach((tile) => {
    tile.addEventListener("pointermove", (e) => {
      const r = tile.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      tile.style.setProperty("--ry", `${x * 6}deg`);
      tile.style.setProperty("--rx", `${-y * 6}deg`);
    });
    tile.addEventListener("pointerleave", () => {
      tile.style.removeProperty("--rx");
      tile.style.removeProperty("--ry");
    });
  });
}

/** Give the sticky header a shadow once the page is scrolled. */
function wireHeaderShadow() {
  const header = document.querySelector(".site-header");
  const update = () => header.classList.toggle("is-scrolled", scrollY > 8);
  addEventListener("scroll", update, { passive: true });
  update();
}

/** Left and right arrow keys move between Featured tabs. */
function wireTabKeys() {
  const tabs = document.getElementById("featured-tabs");
  tabs.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const all = [...tabs.querySelectorAll(".tab")];
    const next = all[(all.indexOf(document.activeElement) + (e.key === "ArrowRight" ? 1 : -1) + all.length) % all.length];
    next.focus();
    next.click();
  });
}

/** Open and close the mobile menu. */
function wireNavToggle() {
  const button = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    button.setAttribute("aria-expanded", String(open));
    button.textContent = open ? "Close" : "Menu";
  };
  button.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) setOpen(false);
  });
}

renderCategoryTiles(CATALOG.categories);
renderFeatured(CATALOG.categories);
renderStatesCollection();
renderFooter(CATALOG);
renderSocial(CATALOG.social);
wireStoreLinks();
protectImages();
wireNavToggle();
wireVideos();
watchImages();
wireStripButtons();
wireReveals();
wireTilt();
wireHeaderShadow();
wireTabKeys();

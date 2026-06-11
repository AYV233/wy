let spots = loadSpots();
let siteSettings = loadSiteSettings();
let activeFilter = "全部";

const elements = {
  scrollProgress: document.querySelector("[data-scroll-progress]"),
  nav: document.querySelector("[data-nav]"),
  navToggle: document.querySelector("[data-nav-toggle]"),
  form: document.querySelector("[data-admin-form]"),
  submitLabel: document.querySelector("[data-submit-label]"),
  clearForm: document.querySelector("[data-clear-form]"),
  reset: document.querySelector("[data-reset]"),
  list: document.querySelector("[data-admin-list]"),
  filter: document.querySelector("[data-admin-filter]"),
  totalCount: document.querySelector("[data-total-count]"),
  featuredCount: document.querySelector("[data-featured-count]"),
  categoryCount: document.querySelector("[data-category-count]"),
  mediaForm: document.querySelector("[data-media-form]"),
  resetMedia: document.querySelector("[data-reset-media]"),
  mediaPreview: document.querySelector("[data-media-preview]"),
  mediaPreviewSource: document.querySelector("[data-media-preview-source]"),
  mediaPreviewCopy: document.querySelector("[data-media-preview-copy]"),
};

function createId(title) {
  return `${title.toLowerCase().replace(/\s+/g, "-")}-${Date.now()}`;
}

function splitLines(value) {
  return String(value || "")
    .split(/\n+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function splitHighlights(value) {
  return String(value || "")
    .split(/[，,]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function parseCoordinate(value, fallback) {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function formToSpot(form) {
  const data = new FormData(form);
  const title = String(data.get("title")).trim();
  const image = String(data.get("image")).trim();
  const id = String(data.get("id")).trim() || createId(title);
  const lat = parseCoordinate(data.get("lat"), 29.325);
  const lng = parseCoordinate(data.get("lng"), 118.111);
  const description = String(data.get("description")).trim();
  const subtitle = String(data.get("subtitle")).trim();
  const gallery = splitLines(data.get("gallery"));

  return {
    id,
    title,
    subtitle,
    heading: String(data.get("heading")).trim() || subtitle,
    category: String(data.get("category")),
    season: String(data.get("season")).trim() || "四季皆宜",
    duration: String(data.get("duration")).trim() || "约 2 小时",
    route: String(data.get("route")).trim() || "篁岭景区内慢行游览",
    tips: String(data.get("tips")).trim() || "建议预留半日游览。",
    featured: data.get("featured") === "on",
    address: String(data.get("address")).trim() || "江西省上饶市婺源县江湾镇篁岭景区",
    coords: [lat, lng],
    image,
    gallery: gallery.length ? gallery : [image],
    description,
    story: String(data.get("story")).trim() || description,
    highlights: splitHighlights(data.get("highlights")),
  };
}

function fillForm(spot) {
  elements.form.elements.id.value = spot.id;
  elements.form.elements.title.value = spot.title || "";
  elements.form.elements.subtitle.value = spot.subtitle || "";
  elements.form.elements.heading.value = spot.heading || "";
  elements.form.elements.category.value = spot.category || "古村天街";
  elements.form.elements.image.value = spot.image || "";
  elements.form.elements.gallery.value = safeImages(spot).join("\n");
  elements.form.elements.description.value = spot.description || "";
  elements.form.elements.story.value = spot.story || "";
  elements.form.elements.season.value = spot.season || "";
  elements.form.elements.duration.value = spot.duration || "";
  elements.form.elements.route.value = spot.route || "";
  elements.form.elements.tips.value = spot.tips || "";
  elements.form.elements.highlights.value = (spot.highlights || []).join("，");
  elements.form.elements.address.value = spot.address || "";
  elements.form.elements.lat.value = spot.coords?.[0] ?? "";
  elements.form.elements.lng.value = spot.coords?.[1] ?? "";
  elements.form.elements.featured.checked = Boolean(spot.featured);
  elements.submitLabel.textContent = "保存修改";
  elements.form.scrollIntoView({ behavior: "smooth", block: "start" });
}

function clearForm() {
  elements.form.reset();
  elements.form.elements.id.value = "";
  elements.submitLabel.textContent = "新增景点";
}

function renderStats() {
  elements.totalCount.textContent = spots.length;
  elements.featuredCount.textContent = spots.filter((spot) => spot.featured).length;
  elements.categoryCount.textContent = new Set(spots.map((spot) => spot.category).filter(Boolean)).size;
}

function renderList() {
  const filtered = spots.filter((spot) => activeFilter === "全部" || spot.category === activeFilter);

  elements.list.innerHTML = filtered.length
    ? filtered
        .map(
          (spot) => `
            <div class="admin-item">
              <img src="${spot.image || fallbackImage}" alt="${spot.title}" loading="lazy" />
              <div>
                <strong>${spot.title}</strong>
                <small>${spot.category} · ${spot.featured ? "首页主推" : "常规内容"}</small>
              </div>
              <div class="admin-item-actions">
                <a class="text-link" href="${spotDetailUrl(spot.id)}" target="_blank" rel="noreferrer">预览</a>
                <button type="button" data-edit="${spot.id}">编辑</button>
                <button type="button" data-delete="${spot.id}">删除</button>
              </div>
            </div>
          `,
        )
        .join("")
    : `<p class="admin-empty">当前分类暂无内容。</p>`;

  elements.list.querySelectorAll("img").forEach(setImageFallback);
  elements.list.querySelectorAll("[data-edit]").forEach((button) => {
    button.addEventListener("click", () => {
      const spot = spots.find((item) => item.id === button.dataset.edit);
      if (spot) fillForm(spot);
    });
  });

  elements.list.querySelectorAll("[data-delete]").forEach((button) => {
    button.addEventListener("click", () => {
      if (spots.length <= 1) return;
      spots = spots.filter((spot) => spot.id !== button.dataset.delete);
      saveSpots(spots);
      clearForm();
      renderAll();
    });
  });
}

function fillMediaForm() {
  elements.mediaForm.elements.filmTitle.value = siteSettings.filmTitle;
  elements.mediaForm.elements.filmCopy.value = siteSettings.filmCopy;
  elements.mediaForm.elements.videoPoster.value = siteSettings.videoPoster;
  elements.mediaForm.elements.videoSrc.value = siteSettings.videoSrc;
}

function renderMediaPreview() {
  elements.mediaPreview.poster = siteSettings.videoPoster || fallbackImage;
  elements.mediaPreviewSource.src = siteSettings.videoSrc;
  elements.mediaPreview.load();
  elements.mediaPreviewCopy.textContent = siteSettings.filmCopy;
}

function renderAll() {
  renderStats();
  renderList();
  fillMediaForm();
  renderMediaPreview();
}

function updateScrollProgress() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  elements.scrollProgress.style.transform = `scaleX(${progress})`;
}

elements.navToggle.addEventListener("click", () => {
  const isOpen = elements.nav.classList.toggle("open");
  elements.navToggle.setAttribute("aria-expanded", String(isOpen));
});

elements.nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    elements.nav.classList.remove("open");
    elements.navToggle.setAttribute("aria-expanded", "false");
  });
});

window.addEventListener("scroll", updateScrollProgress);

elements.form.addEventListener("submit", (event) => {
  event.preventDefault();
  const spot = formToSpot(elements.form);
  const existingIndex = spots.findIndex((item) => item.id === spot.id);

  if (existingIndex >= 0) {
    spots.splice(existingIndex, 1, spot);
  } else {
    spots.unshift(spot);
  }

  saveSpots(spots);
  clearForm();
  renderAll();
});

elements.clearForm.addEventListener("click", clearForm);

elements.reset.addEventListener("click", () => {
  spots = defaultSpots;
  saveSpots(spots);
  clearForm();
  renderAll();
});

elements.filter.addEventListener("change", () => {
  activeFilter = elements.filter.value;
  renderList();
});

elements.mediaForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(elements.mediaForm);
  siteSettings = {
    filmTitle: String(data.get("filmTitle")).trim(),
    filmCopy: String(data.get("filmCopy")).trim(),
    videoPoster: String(data.get("videoPoster")).trim(),
    videoSrc: String(data.get("videoSrc")).trim(),
  };
  saveSiteSettings(siteSettings);
  renderMediaPreview();
});

elements.resetMedia.addEventListener("click", () => {
  siteSettings = defaultSiteSettings;
  saveSiteSettings(siteSettings);
  fillMediaForm();
  renderMediaPreview();
});

renderAll();
updateScrollProgress();

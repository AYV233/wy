const spots = loadSpots();
const siteSettings = loadSiteSettings();
const params = new URLSearchParams(window.location.search);
const requestedId = params.get("id");
const spot = spots.find((item) => item.id === requestedId) || spots[0];

const elements = {
  header: document.querySelector("[data-header]"),
  scrollProgress: document.querySelector("[data-scroll-progress]"),
  nav: document.querySelector("[data-nav]"),
  navToggle: document.querySelector("[data-nav-toggle]"),
  detailHero: document.querySelector("[data-detail-hero]"),
  detailCategory: document.querySelector("[data-detail-category]"),
  detailTitle: document.querySelector("[data-detail-title]"),
  detailSubtitle: document.querySelector("[data-detail-subtitle]"),
  detailHeading: document.querySelector("[data-detail-heading]"),
  detailDescription: document.querySelector("[data-detail-description]"),
  detailStory: document.querySelector("[data-detail-story]"),
  detailSeason: document.querySelector("[data-detail-season]"),
  detailDuration: document.querySelector("[data-detail-duration]"),
  detailRoute: document.querySelector("[data-detail-route]"),
  detailTips: document.querySelector("[data-detail-tips]"),
  filmTitle: document.querySelector("[data-film-title]"),
  filmCopy: document.querySelector("[data-film-copy]"),
  filmPlayer: document.querySelector("[data-film-player]"),
  filmSource: document.querySelector("[data-film-source]"),
  galleryTitle: document.querySelector("[data-gallery-title]"),
  gallery: document.querySelector("[data-gallery]"),
  highlights: document.querySelector("[data-highlights]"),
  mapTitle: document.querySelector("[data-map-title]"),
  mapAddress: document.querySelector("[data-map-address]"),
  mapFrame: document.querySelector("[data-map-frame]"),
  mapLink: document.querySelector("[data-map-link]"),
  lightbox: document.querySelector("[data-lightbox]"),
  lightboxImage: document.querySelector("[data-lightbox-img]"),
};

function renderDetail() {
  document.title = `${spot.title} | 婺源篁岭`;
  setBackgroundImage(elements.detailHero, spot.image);
  elements.detailCategory.textContent = spot.category || "篁岭风物";
  elements.detailTitle.textContent = spot.title;
  elements.detailSubtitle.textContent = spot.subtitle;
  elements.detailHeading.textContent = spot.heading || spot.subtitle;
  elements.detailDescription.textContent = spot.description;
  elements.detailStory.textContent = spot.story || spot.description;
  elements.detailSeason.textContent = spot.season || "四季皆宜";
  elements.detailDuration.textContent = spot.duration || "约 2 小时";
  elements.detailRoute.textContent = spot.route || "篁岭景区内慢行游览";
  elements.detailTips.textContent = spot.tips || "建议预留半日游览。";
  elements.galleryTitle.textContent = `${spot.title}影像`;

  elements.highlights.innerHTML = (spot.highlights || [])
    .map((highlight) => `<span>${highlight}</span>`)
    .join("");

  elements.gallery.innerHTML = safeImages(spot)
    .map(
      (src, index) => `
        <button type="button" data-gallery-src="${src}" aria-label="查看${spot.title}图片 ${index + 1}">
          <img src="${src}" alt="${spot.title}风景图片 ${index + 1}" loading="lazy" />
        </button>
      `,
    )
    .join("");

  elements.gallery.querySelectorAll("img").forEach(setImageFallback);
  elements.gallery.querySelectorAll("[data-gallery-src]").forEach((button) => {
    button.addEventListener("click", () => openLightbox(button.dataset.gallerySrc, `${spot.title}高清风景`));
  });

  const [lat, lng] = spot.coords || [29.248, 117.861];
  elements.mapTitle.textContent = `${spot.title} · 篁岭景区`;
  elements.mapAddress.textContent = spot.address || "江西省上饶市婺源县江湾镇篁岭景区";
  elements.mapFrame.src = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.045}%2C${lat - 0.03}%2C${lng + 0.045}%2C${lat + 0.03}&layer=mapnik&marker=${lat}%2C${lng}`;
  elements.mapLink.href = `https://uri.amap.com/marker?position=${lng},${lat}&name=${encodeURIComponent(spot.title)}`;
}

function renderFilm() {
  elements.filmTitle.textContent = siteSettings.filmTitle;
  elements.filmCopy.textContent = siteSettings.filmCopy;
  elements.filmPlayer.poster = siteSettings.videoPoster || fallbackImage;
  elements.filmSource.src = siteSettings.videoSrc;
  elements.filmPlayer.load();
}

function openLightbox(src, alt) {
  elements.lightboxImage.src = src;
  elements.lightboxImage.alt = alt;
  elements.lightbox.classList.add("open");
  elements.lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  elements.lightbox.classList.remove("open");
  elements.lightbox.setAttribute("aria-hidden", "true");
  elements.lightboxImage.removeAttribute("src");
}

function observeReveals() {
  const reveals = document.querySelectorAll(".reveal:not(.visible)");
  if (!("IntersectionObserver" in window)) {
    reveals.forEach((item) => item.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 },
  );

  reveals.forEach((item) => observer.observe(item));
}

function updateScrollMotion() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  elements.scrollProgress.style.transform = `scaleX(${progress})`;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const heroOffset = Math.min(window.scrollY * 0.08, 38);
  elements.detailHero.style.setProperty("--parallax-y", `${heroOffset}px`);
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

window.addEventListener("scroll", updateScrollMotion);

document.querySelector("[data-close-lightbox]").addEventListener("click", closeLightbox);
elements.lightbox.addEventListener("click", (event) => {
  if (event.target === elements.lightbox) closeLightbox();
});
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLightbox();
});

renderDetail();
renderFilm();
observeReveals();
updateScrollMotion();

let spots = loadSpots();
const siteSettings = loadSiteSettings();
let activeIndex = 0;
let activeFilter = "全部";
let carouselTimer;

const elements = {
  header: document.querySelector("[data-header]"),
  scrollProgress: document.querySelector("[data-scroll-progress]"),
  nav: document.querySelector("[data-nav]"),
  navToggle: document.querySelector("[data-nav-toggle]"),
  heroMedia: document.querySelector("[data-hero-media]"),
  heroTitle: document.querySelector("[data-hero-title]"),
  heroCopy: document.querySelector("[data-hero-copy]"),
  heroAction: document.querySelector("[data-hero-action]"),
  dots: document.querySelector("[data-dots]"),
  spotGrid: document.querySelector("[data-spot-grid]"),
  detailHero: document.querySelector("[data-detail-hero]"),
  detailTitle: document.querySelector("[data-detail-title]"),
  detailSubtitle: document.querySelector("[data-detail-subtitle]"),
  detailHeading: document.querySelector("[data-detail-heading]"),
  detailDescription: document.querySelector("[data-detail-description]"),
  detailSeason: document.querySelector("[data-detail-season]"),
  detailCategory: document.querySelector("[data-detail-category]"),
  detailTips: document.querySelector("[data-detail-tips]"),
  mapTitle: document.querySelector("[data-map-title]"),
  mapAddress: document.querySelector("[data-map-address]"),
  mapFrame: document.querySelector("[data-map-frame]"),
  mapLink: document.querySelector("[data-map-link]"),
  gallery: document.querySelector("[data-gallery]"),
  filmTitle: document.querySelector("[data-film-title]"),
  filmCopy: document.querySelector("[data-film-copy]"),
  filmPlayer: document.querySelector("[data-film-player]"),
  filmSource: document.querySelector("[data-film-source]"),
  lightbox: document.querySelector("[data-lightbox]"),
  lightboxImage: document.querySelector("[data-lightbox-img]"),
};

function featuredSpots() {
  const selected = spots.filter((spot) => spot.featured);
  return selected.length ? selected : spots;
}

function renderHero(index = activeIndex) {
  const slides = featuredSpots();
  activeIndex = (index + slides.length) % slides.length;
  const spot = slides[activeIndex];

  elements.heroMedia.classList.remove("is-zooming");
  setBackgroundImage(elements.heroMedia, spot.image);
  requestAnimationFrame(() => elements.heroMedia.classList.add("is-zooming"));
  elements.heroTitle.textContent = spot.title;
  elements.heroCopy.textContent = spot.subtitle;
  elements.heroAction.onclick = () => {
    window.location.href = spotDetailUrl(spot.id);
  };

  elements.dots.innerHTML = slides
    .map((_, dotIndex) => `<button type="button" aria-label="切换到第 ${dotIndex + 1} 张" data-dot="${dotIndex}"></button>`)
    .join("");
  elements.dots.querySelectorAll("button").forEach((button, dotIndex) => {
    button.classList.toggle("active", dotIndex === activeIndex);
    button.addEventListener("click", () => {
      renderHero(dotIndex);
      restartCarousel();
    });
  });
}

function renderSpots() {
  const filtered = spots.filter((spot) => activeFilter === "全部" || spot.category === activeFilter);

  elements.spotGrid.innerHTML = filtered
    .map(
      (spot) => `
        <a class="spot-card reveal" href="${spotDetailUrl(spot.id)}" data-spot-id="${spot.id}">
          <img src="${spot.image || fallbackImage}" alt="${spot.title}${spot.subtitle}" loading="lazy" />
          <span class="spot-card-content">
            <span class="tag">${spot.category}</span>
            <h3>${spot.title}</h3>
            <p>${spot.subtitle}</p>
            <span class="card-link">查看详情</span>
          </span>
        </a>
      `,
    )
    .join("");

  elements.spotGrid.querySelectorAll("img").forEach(setImageFallback);
  observeReveals();
}

function selectSpot(id) {
  const spot = spots.find((item) => item.id === id) || spots[0];
  if (!spot) return;

  setBackgroundImage(elements.detailHero, spot.image);
  elements.detailTitle.textContent = spot.title;
  elements.detailSubtitle.textContent = spot.subtitle;
  elements.detailHeading.textContent = spot.heading || spot.subtitle;
  elements.detailDescription.textContent = spot.description;
  elements.detailSeason.textContent = spot.season || "四季皆宜";
  elements.detailCategory.textContent = spot.category || "夜游山居";
  elements.detailTips.textContent = spot.tips || "建议预留半日游览。";
  elements.mapTitle.textContent = `${spot.title} · 篁岭景区`;
  elements.mapAddress.textContent = spot.address || "江西省上饶市婺源县江湾镇篁岭景区";

  const [lat, lng] = spot.coords || [29.248, 117.861];
  elements.mapFrame.src = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.045}%2C${lat - 0.03}%2C${lng + 0.045}%2C${lat + 0.03}&layer=mapnik&marker=${lat}%2C${lng}`;
  elements.mapLink.href = `https://uri.amap.com/marker?position=${lng},${lat}&name=${encodeURIComponent(spot.title)}`;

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

  const heroOffset = Math.min(window.scrollY * 0.08, 42);
  elements.heroMedia.style.setProperty("--parallax-y", `${heroOffset}px`);
}

function restartCarousel() {
  clearInterval(carouselTimer);
  carouselTimer = setInterval(() => renderHero(activeIndex + 1), 5200);
}

function refreshAll() {
  activeIndex = 0;
  renderHero();
  renderSpots();
  selectSpot(spots[0]?.id);
}

function renderFilm() {
  elements.filmTitle.textContent = siteSettings.filmTitle;
  elements.filmCopy.textContent = siteSettings.filmCopy;
  elements.filmPlayer.poster = siteSettings.videoPoster || fallbackImage;
  elements.filmSource.src = siteSettings.videoSrc;
  elements.filmPlayer.load();
}

document.querySelector("[data-prev]").addEventListener("click", () => {
  renderHero(activeIndex - 1);
  restartCarousel();
});

document.querySelector("[data-next]").addEventListener("click", () => {
  renderHero(activeIndex + 1);
  restartCarousel();
});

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

window.addEventListener("scroll", () => {
  elements.header.classList.toggle("scrolled", window.scrollY > 18);
  updateScrollMotion();
});

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((item) => item.classList.toggle("active", item === button));
    renderSpots();
    document.querySelector("#spots").scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

document.querySelector("[data-close-lightbox]").addEventListener("click", closeLightbox);
elements.lightbox.addEventListener("click", (event) => {
  if (event.target === elements.lightbox) closeLightbox();
});
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLightbox();
});

refreshAll();
renderFilm();
restartCarousel();
observeReveals();
updateScrollMotion();

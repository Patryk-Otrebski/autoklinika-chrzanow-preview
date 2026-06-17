import Lenis from "lenis";

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---- Smooth scroll (szybki, snappy) — inicjalizowany raz ---- */
const canSmoothScroll = !reduceMotion() && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
let lenis: Lenis | null = null;
if (canSmoothScroll) {
  lenis = new Lenis({ lerp: 0.16, wheelMultiplier: 1.05, smoothWheel: true });
  const raf = (time: number) => {
    lenis!.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
}

/* ---- Stan nagłówka przy scrollu (listener raz, element odświeżany na nawigacji) ---- */
let header: HTMLElement | null = null;
let scrollTopButton: HTMLButtonElement | null = null;
const updateScrollTopButton = () => scrollTopButton?.classList.toggle("is-visible", window.scrollY > Math.min(520, window.innerHeight * 0.7));
const onScroll = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 12);
  updateScrollTopButton();
};
window.addEventListener("scroll", onScroll, { passive: true });

function initMenu() {
  const toggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
  if (toggle && toggle.dataset.menuReady !== "true") {
    toggle.dataset.menuReady = "true";
    toggle.addEventListener("click", () => {
      document.body.classList.toggle("menu-open");
      const open = document.body.classList.contains("menu-open");
      toggle.setAttribute("aria-label", open ? "Zamknij menu" : "Otwórz menu");
    });
  }
  document.querySelectorAll<HTMLElement>(".nav a").forEach((link) => {
    if (link.dataset.menuLinkReady === "true") return;
    link.dataset.menuLinkReady = "true";
    link.addEventListener("click", () => document.body.classList.remove("menu-open"));
  });
}

function initForms() {
  document.querySelectorAll<HTMLFormElement>("[data-form]").forEach((form) => {
    if (form.dataset.formReady === "true") return;
    form.dataset.formReady = "true";
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      form.querySelector<HTMLElement>("[data-form-status]")?.classList.add("visible");
      form.reset();
    });
  });
}

function initScrollTop() {
  scrollTopButton = document.querySelector<HTMLButtonElement>("[data-scroll-top]");
  updateScrollTopButton();
  if (!scrollTopButton || scrollTopButton.dataset.scrollTopReady === "true") return;

  scrollTopButton.dataset.scrollTopReady = "true";
  scrollTopButton.addEventListener("click", () => {
    if (reduceMotion()) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    if (lenis) {
      lenis.scrollTo(0, {
        duration: 1.05,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
      });
      return;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---- Reveal: jeden obserwator, każdy element animowany dokładnie raz ---- */
function initReveals() {
  const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
  if (reduceMotion()) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  document.querySelectorAll<HTMLElement>("[data-reveal-block]").forEach((block) => {
    block.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el, i) => {
      el.style.transitionDelay = `${Math.min(i * 70, 360)}ms`;
    });
  });
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -6% 0px", threshold: 0.08 }
  );
  items.forEach((el) => io.observe(el));
}

function setup() {
  header = document.querySelector<HTMLElement>(".site-header");
  onScroll();
  lenis?.resize();
  initMenu();
  initForms();
  initScrollTop();
  initReveals();
}

// Fires on initial load and after every view transition (Astro ClientRouter).
document.addEventListener("astro:page-load", setup);
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", setup, { once: true });
} else {
  setup();
}

import Lenis from "lenis";

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---- Smooth scroll (szybki, snappy) — inicjalizowany raz ---- */
let lenis: Lenis | null = null;
if (!reduceMotion()) {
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
  toggle?.addEventListener("click", () => {
    document.body.classList.toggle("menu-open");
    const open = document.body.classList.contains("menu-open");
    toggle.setAttribute("aria-label", open ? "Zamknij menu" : "Otwórz menu");
  });
  document.querySelectorAll(".nav a").forEach((link) =>
    link.addEventListener("click", () => document.body.classList.remove("menu-open"))
  );
}

function initForms() {
  document.querySelectorAll<HTMLFormElement>("[data-form]").forEach((form) => {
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

/* ---- Radar: one clock drives sweep angle and hit state ---- */
const RADAR_DURATION = 5500;
const RADAR_HIT_COOLDOWN = 850;
const RADAR_PING_MS = 240;

function signedAngleDelta(current: number, target: number) {
  return ((target - current + 540) % 360) - 180;
}

function initRadars() {
  if (reduceMotion()) return;

  document.querySelectorAll<HTMLElement>(".process-wheel").forEach((wheel) => {
    if (wheel.dataset.radarReady === "true") return;

    const nodes = Array.from(wheel.querySelectorAll<HTMLElement>(".process-node"));
    if (!nodes.length) return;

    wheel.dataset.radarReady = "true";
    const lastHits = new WeakMap<HTMLElement, number>();
    const lastDeltas = new WeakMap<HTMLElement, number>();
    const start = performance.now();

    const ping = (node: HTMLElement, now: number) => {
      const lastHit = lastHits.get(node) ?? -Infinity;
      if (now - lastHit < RADAR_HIT_COOLDOWN) return;

      lastHits.set(node, now);
      node.classList.remove("is-detected");
      void node.offsetWidth;
      node.classList.add("is-detected");
      window.setTimeout(() => node.classList.remove("is-detected"), RADAR_PING_MS);
    };

    const tick = (now: number) => {
      if (!document.documentElement.contains(wheel)) return;

      const angle = (((now - start) % RADAR_DURATION) / RADAR_DURATION) * 360;
      wheel.style.setProperty("--radar-angle", `${angle.toFixed(2)}deg`);

      const wheelRect = wheel.getBoundingClientRect();
      const centerX = wheelRect.left + wheelRect.width / 2;
      const centerY = wheelRect.top + wheelRect.height / 2;

      nodes.forEach((node) => {
        const nodeRect = node.getBoundingClientRect();
        const nodeX = nodeRect.left + nodeRect.width / 2;
        const nodeY = nodeRect.top + nodeRect.height / 2;
        const nodeAngle = (Math.atan2(nodeY - centerY, nodeX - centerX) * 180) / Math.PI;
        const normalizedNodeAngle = (nodeAngle + 360) % 360;
        const delta = signedAngleDelta(angle, normalizedNodeAngle);
        const previousDelta = lastDeltas.get(node);

        if (previousDelta !== undefined && previousDelta >= 0 && delta < 0) {
          ping(node, now);
        }

        lastDeltas.set(node, delta);
      });

      requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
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
  initRadars();
  initReveals();
}

// Fires on initial load and after every view transition (Astro ClientRouter).
document.addEventListener("astro:page-load", setup);

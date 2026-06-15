import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.classList.toggle("motion-ready", !reduceMotion);

const header = document.querySelector<HTMLElement>(".site-header");
const toggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");

function setHeaderState() {
  header?.classList.toggle("is-scrolled", window.scrollY > 12);
}

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

toggle?.addEventListener("click", () => {
  document.body.classList.toggle("menu-open");
  const open = document.body.classList.contains("menu-open");
  toggle.setAttribute("aria-label", open ? "Zamknij menu" : "Otwórz menu");
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => document.body.classList.remove("menu-open"));
});

document.querySelectorAll<HTMLFormElement>("[data-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.querySelector<HTMLElement>("[data-form-status]")?.classList.add("visible");
    form.reset();
  });
});

if (!reduceMotion) {
  const lenis = new Lenis({
    duration: 1.05,
    smoothWheel: true,
    wheelMultiplier: 0.82
  });

  function raf(time: number) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);

  gsap.registerPlugin(ScrollTrigger);

  gsap.to("[data-reveal]", {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: "power3.out",
    stagger: 0.08,
    scrollTrigger: {
      trigger: "main",
      start: "top 80%"
    }
  });

  gsap.utils.toArray<HTMLElement>("[data-reveal-block]").forEach((block) => {
    gsap.fromTo(
      block.querySelectorAll("[data-reveal]"),
      { opacity: 0, y: 34 },
      {
        opacity: 1,
        y: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: block,
          start: "top 74%"
        }
      }
    );
  });

  gsap.to(".process-wheel", {
    rotate: 24,
    ease: "none",
    scrollTrigger: {
      trigger: ".process-card",
      start: "top bottom",
      end: "bottom top",
      scrub: true
    }
  });

  gsap.utils.toArray<HTMLElement>(".service-card").forEach((card) => {
    const image = card.querySelector("img");
    if (!image) return;
    gsap.fromTo(
      image,
      { yPercent: -4 },
      {
        yPercent: 5,
        ease: "none",
        scrollTrigger: {
          trigger: card,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      }
    );
  });
} else {
  document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
    el.style.opacity = "1";
    el.style.transform = "none";
  });
}

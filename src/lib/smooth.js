import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "./motion";

let lenis = null;

export const NAV_H = 56;

export function initSmooth() {
  if (typeof window === "undefined") return () => {};
  window.history.scrollRestoration = "manual";
  if (prefersReducedMotion()) return () => {};

  lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4) });
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (time) => lenis && lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(tick);
    lenis?.destroy();
    lenis = null;
  };
}

export function scrollToY(y, { immediate = false } = {}) {
  if (lenis) {
    // page height changes on route change; make Lenis re-measure before clamping
    lenis.resize();
    lenis.scrollTo(y, { immediate, force: true, duration: 1.2 });
  } else {
    window.scrollTo({ top: y, behavior: immediate || prefersReducedMotion() ? "auto" : "smooth" });
  }
}

export function scrollToEl(el, opts = {}) {
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - NAV_H;
  scrollToY(Math.max(0, y), opts);
}

export function scrollToSection(id, opts) {
  scrollToEl(document.getElementById(id), opts);
}

export const stopScroll = () => lenis?.stop();
export const startScroll = () => lenis?.start();

// Height of the full-width poster on a project page (matches the banner's CSS clamp).
export const bannerHeight = () => Math.min(640, Math.max(280, window.innerHeight * 0.56));

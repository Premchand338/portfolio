import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(ScrollTrigger, CustomEase);
CustomEase.create("main", "0.76,0,0.24,1");
CustomEase.create("enter", "0.22,1,0.36,1");

// DESIGN_DIRECTION §4 — sharp in-out, no spring / bounce anywhere.
export const EASE_MAIN = [0.76, 0, 0.24, 1];
export const EASE_ENTER = [0.22, 1, 0.36, 1];
export const DUR = { micro: 0.15, ui: 0.3, reveal: 0.6, page: 0.9 };
export const STAGGER = 0.05;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const isDesktopPointer = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(pointer: fine) and (hover: hover) and (min-width: 768px)").matches;

export const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r()));
export const frames = async (n = 2) => {
  for (let i = 0; i < n; i++) await nextFrame();
};

export { gsap, ScrollTrigger };

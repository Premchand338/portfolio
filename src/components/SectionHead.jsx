import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../lib/motion";

/**
 * 1px rule with the section number + title sitting on it (§2, §4.3).
 * On scroll (once): a violet diagonal slash sweeps across the head — the episode's
 * slash wipe — the rule draws left → right behind it, the number and title slide up,
 * then the "X = Y" thesis chip stamps in.
 */
export default function SectionHead({ num, title, line, chip, total = "06" }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    const ctx = gsap.context(() => {
      const trigger = { trigger: el, start: "top 88%", once: true };
      if (prefersReducedMotion()) {
        gsap.set("[data-slash]", { display: "none" });
        gsap.from(el, { opacity: 0, duration: 0.6, scrollTrigger: trigger });
        return;
      }
      gsap
        .timeline({ scrollTrigger: trigger })
        .fromTo("[data-slash]", { xPercent: 0 }, { xPercent: 300, duration: 0.85, ease: "main" })
        .from("[data-rule]", { scaleX: 0, transformOrigin: "left center", duration: 0.6, ease: "main" }, "<0.15")
        .from("[data-sh]", { yPercent: 110, duration: 0.6, ease: "enter", stagger: 0.05 }, "-=0.35")
        .from("[data-line]", { opacity: 0, y: 16, duration: 0.6, ease: "enter" }, "-=0.4")
        .from("[data-chip]", { opacity: 0, scale: 1.25, rotate: -4, duration: 0.45, ease: "enter" }, "-=0.2");
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <header ref={ref} className="relative mb-16 md:mb-26">
      <div aria-hidden="true" className="pointer-events-none absolute -top-6 h-20 inset-x-0 overflow-hidden">
        {/* gsap moves the outer box; the inner one only holds the slant */}
        <div data-slash className="absolute inset-y-0 right-full w-[55%]">
          <div className="h-full w-full bg-red -skew-x-[18deg]" />
        </div>
      </div>
      <div data-rule className="h-px bg-ink" />
      <div className="grid12 pt-3">
        <div className="col-span-1 md:col-span-2 overflow-hidden">
          <span data-sh className="block t-meta">
            {num}
          </span>
        </div>
        <div className="col-span-2 md:col-span-8 overflow-hidden">
          <h2 data-sh className="block t-h3">
            {title}
          </h2>
        </div>
        <div className="col-span-1 md:col-span-2 overflow-hidden text-right">
          <span data-sh className="block t-meta" aria-hidden="true">
            {num}/{total}
          </span>
        </div>
      </div>
      {line && (
        <p data-line className="t-body mt-10 md:mt-16 text-[1.25rem] md:text-[1.5rem] leading-snug">
          {line}
        </p>
      )}
      {chip && (
        <p className="mt-6">
          <span data-chip className="chip">
            {chip}
          </span>
        </p>
      )}
    </header>
  );
}

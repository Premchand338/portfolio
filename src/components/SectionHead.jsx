import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../lib/motion";

/**
 * 1px rule with the section number + title sitting on it (§2, §4.3).
 * On scroll: the rule draws left → right, then number and title slide up from below it.
 */
export default function SectionHead({ num, title, line, total = "06" }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    const ctx = gsap.context(() => {
      const trigger = { trigger: el, start: "top 88%", once: true };
      if (prefersReducedMotion()) {
        gsap.from(el, { opacity: 0, duration: 0.6, scrollTrigger: trigger });
        return;
      }
      gsap
        .timeline({ scrollTrigger: trigger })
        .from("[data-rule]", { scaleX: 0, transformOrigin: "left center", duration: 0.6, ease: "main" })
        .from("[data-sh]", { yPercent: 110, duration: 0.6, ease: "enter", stagger: 0.05 }, "-=0.25")
        .from("[data-line]", { opacity: 0, y: 16, duration: 0.6, ease: "enter" }, "-=0.4");
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <header ref={ref} className="mb-16 md:mb-26">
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
    </header>
  );
}

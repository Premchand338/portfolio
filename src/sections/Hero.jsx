import { useEffect, useLayoutEffect, useRef } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useContent, useTransitionNav, useUI } from "../context/contexts";
import { DUR, EASE_ENTER, EASE_MAIN } from "../lib/motion";
import PhotoOrbit from "../components/PhotoOrbit";
import Swash from "../components/Swash";
import { RollButton } from "../components/ui";

/** Where the yellow side of the split starts once the intro has played (% of the hero's width). */
const SEAM_DESKTOP = 66;
const SEAM_PHONE = 74;

/**
 * Split wipe (from the Vasundhara episode): a yellow panel sits on the right of the hero.
 * After the intro it slides in from the right edge; scrolling away pushes the seam left until
 * yellow fills the hero, which hands over to the next section. The headline is drawn twice and
 * the copy on the yellow side is violet, so each word changes colour as the seam crosses it.
 */
function useSplitWipe(sectionRef, titleRef, introDone) {
  const reduce = useReducedMotion();
  const intro = useMotionValue(reduce ? 1 : 0);
  const geom = useRef({ width: 1, titleLeft: 0, start: SEAM_DESKTOP });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });

  useLayoutEffect(() => {
    const measure = () => {
      const s = sectionRef.current?.getBoundingClientRect();
      const t = titleRef.current?.getBoundingClientRect();
      if (!s || !t) return;
      geom.current = { width: s.width, titleLeft: t.left - s.left, start: s.width < 768 ? SEAM_PHONE : SEAM_DESKTOP };
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [sectionRef, titleRef]);

  useEffect(() => {
    if (!introDone || reduce) return;
    const c = animate(intro, 1, { duration: 1.1, ease: EASE_MAIN, delay: 0.25 });
    return () => c.stop();
  }, [introDone, reduce, intro]);

  // seam position in % of the hero width
  const seam = useTransform([intro, scrollYProgress], ([a, p]) => {
    const start = geom.current.start;
    const atRest = 100 - a * (100 - start);
    return reduce ? start : atRest * (1 - Math.min(1, p * 1.15));
  });
  const panelLeft = useTransform(seam, (v) => `${v}%`);
  const clip = useTransform(seam, (v) => {
    const { width, titleLeft } = geom.current;
    const px = Math.max(0, (v / 100) * width - titleLeft);
    return `inset(0 0 0 ${px}px)`;
  });
  return { panelLeft, clip };
}

export default function Hero() {
  const { introDone } = useUI();
  const { hero, site, ui } = useContent();
  const { goToSection, wipeTo } = useTransitionNav();
  const state = introDone ? "show" : "hide";
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const { panelLeft, clip } = useSplitWipe(sectionRef, titleRef, introDone);

  const lines = (tone) =>
    hero.lines.map((l, i) => (
      <span key={l} className="mask">
        <motion.span className="block" initial="hide" animate={state} variants={line} custom={i}>
          {l}
          {i === hero.lines.length - 1 && <span className={tone === "base" ? "red-stop" : ""}>.</span>}
        </motion.span>
      </span>
    ));

  const line = {
    hide: { y: "105%" },
    show: (i) => ({ y: 0, transition: { duration: DUR.page, ease: EASE_MAIN, delay: 0.1 + i * 0.06 } }),
  };
  const fade = {
    hide: { opacity: 0, y: 16 },
    show: (d) => ({ opacity: 1, y: 0, transition: { duration: DUR.reveal, ease: EASE_ENTER, delay: d } }),
  };

  return (
    <section
      ref={sectionRef}
      id="index"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden min-h-[100svh] pt-[var(--nav-h)] flex flex-col scroll-mt-0"
    >
      <motion.div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 -z-10 bg-[var(--wipe)]"
        style={{ left: panelLeft }}
      />
      <div className="wrap flex-1 flex flex-col pt-8 md:pt-10 pb-8">
        {/* top row: side meta + availability */}
        <motion.div className="grid12 gap-y-6" initial="hide" animate={state} variants={fade} custom={0.5}>
          <ul className="col-span-4 md:col-span-4 t-meta space-y-1">
            {hero.meta.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <p className="col-span-4 md:col-start-9 md:col-span-4 md:justify-self-end t-meta inline-flex items-center gap-2 self-start">
            <span className="block w-2 h-2 rounded-full bg-red" aria-hidden="true" />
            {site.availability}
          </p>
        </motion.div>

        <div className="flex-1 min-h-10" />

        {/* headline + illustration share one grid row */}
        <div className="grid12 items-end gap-y-10">
          <h1
            ref={titleRef}
            id="hero-title"
            className="t-display t-display--hero col-[1/-1] row-start-1 relative z-10"
            aria-label={`${hero.lines.join(" ")}.`}
          >
            <span aria-hidden="true">{lines("base")}</span>
            {/* the same words, violet, visible only on the yellow side of the seam */}
            <motion.span aria-hidden="true" className="absolute inset-0 text-[var(--wipe-ink)]" style={{ clipPath: clip }}>
              {lines("over")}
            </motion.span>
            <Swash play={introDone} delay={1.2} className="w-[min(46vw,560px)] h-[0.32em] -mt-[0.05em]" />
          </h1>
          <div className="col-start-2 col-span-3 row-start-2 md:col-start-10 md:col-span-3 md:row-start-1 md:mb-[0.5vw]">
            <PhotoOrbit ready={introDone} ring={ui.orbit} alt={ui.photoAlt} />
          </div>
        </div>

        {/* bottom row */}
        <motion.div
          className="mt-10 md:mt-16 pt-6 border-t border-ink grid12 gap-y-6 items-start"
          initial="hide"
          animate={state}
          variants={fade}
          custom={0.65}
        >
          <p className="col-span-4 md:col-span-5 t-body text-[1.1875rem] md:text-[1.375rem] leading-snug">{hero.sub}</p>
          <div className="col-span-4 md:col-start-6 md:col-span-4 flex flex-wrap gap-3">
            <RollButton
              as="a"
              href="/#works"
              onClick={(e) => {
                e.preventDefault();
                goToSection("works");
              }}
            >
              {hero.primary}
            </RollButton>
            <RollButton
              as="a"
              variant="ghost"
              href={site.cvPage}
              onClick={(e) => {
                e.preventDefault();
                wipeTo(site.cvPage);
              }}
            >
              {hero.secondary}
            </RollButton>
          </div>
          <p className="hidden md:block md:col-start-10 md:col-span-3 md:justify-self-end t-meta self-end">
            {hero.scrollHint}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

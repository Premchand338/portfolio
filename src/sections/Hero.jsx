import { motion } from "framer-motion";
import { useTransitionNav, useUI } from "../context/contexts";
import { DUR, EASE_ENTER, EASE_MAIN } from "../lib/motion";
import { hero, site } from "../data/content";
import HeroArt from "../components/HeroArt";
import { RollButton } from "../components/ui";

export default function Hero() {
  const { introDone } = useUI();
  const { goToSection } = useTransitionNav();
  const state = introDone ? "show" : "hide";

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
      id="index"
      aria-labelledby="hero-title"
      className="relative min-h-[100svh] pt-[var(--nav-h)] flex flex-col scroll-mt-0"
    >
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
            id="hero-title"
            className="t-display t-display--hero col-[1/-1] row-start-1 relative z-10"
            aria-label={`${hero.lines.join(" ")}.`}
          >
            {hero.lines.map((l, i) => (
              <span key={l} className="mask" aria-hidden="true">
                <motion.span className="block" initial="hide" animate={state} variants={line} custom={i}>
                  {l}
                  {i === hero.lines.length - 1 && <span className="red-stop">.</span>}
                </motion.span>
              </span>
            ))}
          </h1>
          <div className="col-start-2 col-span-3 row-start-2 md:col-start-10 md:col-span-3 md:row-start-1 md:mb-[0.5vw]">
            <HeroArt ready={introDone} />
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
            <RollButton as="a" variant="ghost" href={site.resume} target="_blank" rel="noopener" download>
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

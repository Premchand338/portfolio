import { motion } from "framer-motion";
import SectionHead from "../components/SectionHead";
import { Gears } from "../components/Turners";
import { Reveal } from "../components/ui";
import { useContent } from "../context/contexts";
import { DUR, EASE_ENTER, EASE_MAIN } from "../lib/motion";

function Timeline() {
  const { about } = useContent();
  const n = about.timeline.length;
  return (
    <motion.ol
      className="relative mt-26 md:mt-42 grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6 pl-8 md:pl-0 md:pt-10"
      initial="hide"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      aria-label="timeline"
    >
      {/* the line: vertical on mobile, horizontal on desktop */}
      <motion.span
        aria-hidden="true"
        className="absolute bg-ink left-[5px] top-0 bottom-0 w-px md:left-0 md:right-0 md:top-[5px] md:bottom-auto md:w-auto md:h-px origin-top md:origin-left"
        variants={{
          hide: { scaleX: 0, scaleY: 0 },
          show: { scaleX: 1, scaleY: 1, transition: { duration: DUR.page, ease: EASE_MAIN } },
        }}
      />
      {about.timeline.map(([t, line], i) => (
        <motion.li
          key={t}
          className="relative"
          variants={{
            hide: { opacity: 0, y: 16 },
            show: { opacity: 1, y: 0, transition: { duration: DUR.reveal, ease: EASE_ENTER, delay: 0.4 + i * 0.12 } },
          }}
        >
          <span
            aria-hidden="true"
            className={`absolute -left-8 top-[0.35em] md:left-0 md:-top-10 block w-[11px] h-[11px] ${
              i === n - 1 ? "bg-red" : "bg-ink"
            }`}
          />
          <span className="t-meta block mb-1">0{i + 1}</span>
          <span className="t-h3 block">{t}</span>
          <span className="t-body block mt-2 max-w-[30ch]">{line}</span>
        </motion.li>
      ))}
    </motion.ol>
  );
}

export default function About() {
  const { about, heads, ui } = useContent();
  return (
    <section id="about" className="section wrap" aria-labelledby="about-title">
      <SectionHead num="02" title={<span id="about-title">{heads.about.title}</span>} chip={heads.about.chip} />

      <div className="grid12 gap-y-16">
        <div className="col-span-4 md:col-span-7">
          <Reveal>
            <p className="t-statement">
              {about.statement}
              <span className="red-stop">.</span>
            </p>
          </Reveal>
          <Reveal delay={0.15} as="p" className="t-hand text-red mt-6 text-[1.25rem] md:text-[1.625rem] leading-snug max-w-[34ch]">
            {about.hand}
          </Reveal>
          <div className="mt-10 md:mt-16 space-y-1">
            {about.body.map((l, i) => (
              <Reveal key={l} as="p" className="t-body" delay={i * 0.05} y={12}>
                {l}
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="col-span-4 md:col-start-9 md:col-span-4 md:pt-4">
          <dl className="t-meta border-t border-ink">
            {about.facts.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-4 py-3 border-b border-rule">
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <Gears a={ui.gears[0]} b={ui.gears[1]} className="mt-12 max-w-[340px]" />
        </Reveal>
      </div>

      <Timeline />

      <div className="mt-20 md:mt-26 grid12 gap-y-10">
        {about.skills.map(([group, list], i) => (
          <Reveal key={group} className="col-span-4 sm:col-span-2 md:col-span-3 border-t border-ink pt-3" delay={(i % 4) * 0.05}>
            <h3 className="t-meta mb-3">{group}</h3>
            <p className="t-body">{list}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

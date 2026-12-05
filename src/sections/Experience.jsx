import SectionHead from "../components/SectionHead";
import { Reveal, Tbc } from "../components/ui";
import { experience } from "../data/content";

export default function Experience() {
  return (
    <section id="experience" className="section wrap" aria-labelledby="experience-title">
      <SectionHead num="04" title={<span id="experience-title">EXPERIENCE</span>} line={experience.line} chip="LISTEN = BUILD" />
      <ol className="border-t border-ink">
        {experience.rows.map((r, i) => (
          <Reveal as="li" key={r.role} delay={i * 0.05} className="grid12 gap-y-2 py-6 md:py-8 border-b border-ink items-baseline">
            <span className="col-span-4 md:col-span-3 t-meta">
              {r.years.map((part, j) => (part == null ? <Tbc key={j} what="years" /> : <span key={j}>{part}</span>))}
            </span>
            <h3 className="col-span-4 md:col-span-4 t-h3">{r.role}</h3>
            <p className="col-span-4 md:col-span-5 t-body">{r.line}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

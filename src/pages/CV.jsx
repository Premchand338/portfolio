import { useEffect } from "react";
import { Reveal, RollButton } from "../components/ui";
import Swash from "../components/Swash";
import { useTransitionNav } from "../context/contexts";
import { cv } from "../data/content";

/** One numbered block, labelled like the printed resume ("01 — core competencies"). */
function Block({ num, label, children }) {
  return (
    <Reveal as="section" className="grid12 gap-y-4 py-10 md:py-14 border-t border-rule" aria-label={label}>
      <h2 className="t-meta text-red col-span-4 md:col-span-3 uppercase tracking-[0.18em]">
        {num} — {label}
      </h2>
      <div className="col-span-4 md:col-span-9">{children}</div>
    </Reveal>
  );
}

function Links({ links }) {
  const { wipeTo } = useTransitionNav();
  if (!links?.length) return null;
  return (
    <span className="t-meta flex gap-4">
      {links.map((l) => {
        const internal = l.href.startsWith("/");
        return (
          <a
            key={l.label}
            href={l.href}
            {...(internal
              ? { onClick: (e) => { e.preventDefault(); wipeTo(l.href); } }
              : { target: "_blank", rel: "noopener" })}
            className="text-red underline underline-offset-4"
          >
            {l.label}
            {internal ? " →" : " ↗"}
          </a>
        );
      })}
    </span>
  );
}

const Points = ({ items }) => (
  <ul className="mt-3 space-y-2">
    {items.map((p) => (
      <li key={p} className="t-body grid grid-cols-[1rem_1fr]">
        <span aria-hidden="true" className="mt-[0.6em] block w-1.5 h-1.5 bg-red" />
        <span>{p}</span>
      </li>
    ))}
  </ul>
);

export default function CV() {
  useEffect(() => {
    document.title = `CV — ${cv.first} ${cv.last}`;
  }, []);

  return (
    // the resume stays in English, in its normal weights, even when the site is in Hindi
    <article lang="en" className="keep-en pt-[var(--nav-h)]">
      <div className="wrap pt-12 md:pt-20 pb-10">
        <Reveal as="p" className="t-meta text-red mb-6">
          ep cv · the resume, in full
        </Reveal>
        <header className="grid12 gap-y-8 items-end">
          <div className="col-span-4 md:col-span-8">
            <Reveal>
              <h1 className="t-title">
                {cv.first} <span className="t-serif italic normal-case text-red">{cv.last}</span>
              </h1>
            </Reveal>
            <Swash delay={0.4} className="w-[min(60vw,520px)] h-6 mt-1" />
            <Reveal as="p" delay={0.1} className="t-meta mt-6 uppercase tracking-[0.18em]">
              {cv.headline}
            </Reveal>
          </div>
          <Reveal delay={0.15} className="col-span-4 md:col-span-4 md:justify-self-end t-meta md:text-right space-y-1">
            <p>{cv.place}</p>
            <p>
              <a href={`mailto:${cv.email}`} className="text-red underline underline-offset-4">
                {cv.email}
              </a>
            </p>
            <p className="flex md:justify-end gap-4">
              {cv.links.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noopener" className="text-red underline underline-offset-4">
                  {l.label} ↗
                </a>
              ))}
            </p>
          </Reveal>
        </header>

        {cv.pdf && (
          <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-3">
            <RollButton as="a" href={cv.pdf} download>
              download pdf ↓
            </RollButton>
            {cv.pages.length > 0 && (
              <RollButton as="a" variant="ghost" href="#pdf">
                full view ↓
              </RollButton>
            )}
          </Reveal>
        )}

        <Reveal as="p" delay={0.1} className="t-serif mt-14 md:mt-20 text-[1.5rem] md:text-[2.25rem] leading-[1.2] max-w-[40ch] border-t-2 border-ink pt-8">
          {cv.summary}
        </Reveal>
        {cv.sub && (
          <Reveal as="p" delay={0.15} className="t-body mt-5">
            {cv.sub}
          </Reveal>
        )}

        <div className="mt-12">
          <Block num="01" label="core strengths">
            <ul className="flex flex-wrap gap-2">
              {cv.competencies.map((c) => (
                <li key={c} className="t-meta border border-ink rounded-full px-3 py-1.5">
                  {c}
                </li>
              ))}
            </ul>
          </Block>

          <Block num="02" label="experience">
            {cv.experience.map((x) => (
              <div key={x.role}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                  <h3 className="t-serif text-[1.5rem] md:text-[1.75rem]">{x.role}</h3>
                  <span className="t-meta uppercase">{x.when}</span>
                </div>
                <p className="t-body font-bold">{x.org}</p>
                <Points items={x.points} />
              </div>
            ))}
          </Block>

          <Block num="03" label="projects">
            <div className="space-y-10">
              {cv.projects.map((p) => (
                <div key={p.name}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h3 className="t-serif text-[1.5rem] md:text-[1.75rem]">
                      {p.name} <span className="italic text-red">— {p.kind}</span>
                    </h3>
                    <Links links={p.links} />
                  </div>
                  <p className="t-meta uppercase mt-1">{p.stack}</p>
                  <Points items={p.points} />
                </div>
              ))}
            </div>
          </Block>

          <Block num="04" label="skills">
            <dl className="divide-y divide-rule">
              {cv.skills.map(([k, v]) => (
                <div key={k} className="grid md:grid-cols-[12rem_1fr] gap-x-6 gap-y-1 py-3">
                  <dt className="t-body font-bold">{k}</dt>
                  <dd className="t-body">{v}</dd>
                </div>
              ))}
            </dl>
          </Block>

          <Block num="05" label="education">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6">
              <h3 className="t-serif text-[1.5rem] md:text-[1.75rem]">{cv.education.degree}</h3>
              <span className="t-meta uppercase">{cv.education.when}</span>
            </div>
            <p className="t-body mt-1">{cv.education.where}</p>
          </Block>

          <Block num="06" label="personal">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="t-body font-bold">Strengths</h3>
                <p className="t-body">{cv.strengths}</p>
              </div>
              <div>
                <h3 className="t-body font-bold">Languages</h3>
                <p className="t-body">{cv.languages}</p>
              </div>
            </div>
          </Block>
        </div>
      </div>

      {/* the printed resume, every page at full width (rendered from the PDF, so it shows on every phone) */}
      {cv.pages.length > 0 && (
        <section id="pdf" aria-label="resume, full view" className="border-t border-ink scroll-mt-[var(--nav-h)]">
          <div className="wrap py-6 flex flex-wrap items-center justify-between gap-4">
            <h2 className="t-meta text-red uppercase tracking-[0.18em]">the printed cv, full view</h2>
            <a href={cv.pdf} target="_blank" rel="noopener" className="t-meta underline underline-offset-4">
              open the pdf ↗
            </a>
          </div>
          <div className="bg-[#e7e4dc] dark:bg-[#1b1b1b] py-8 md:py-14">
            <div className="wrap space-y-8 md:space-y-12">
              {cv.pages.map((src, i) => (
                <Reveal key={src} as="figure" y={40} className="mx-auto max-w-[900px]">
                  <img
                    src={src}
                    alt={`resume page ${i + 1} of ${cv.pages.length}`}
                    loading={i === 0 ? "eager" : "lazy"}
                    width="1487"
                    height="2104"
                    className="block w-full h-auto bg-white shadow-[0_24px_60px_-20px_rgb(0_0_0/0.35)]"
                  />
                  <figcaption className="t-meta mt-3 text-center">
                    page {i + 1} / {cv.pages.length}
                  </figcaption>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}

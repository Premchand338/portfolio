import { useEffect } from "react";
import { useParams } from "react-router";
import PosterFrame from "../components/PosterFrame";
import { Reveal, RollButton, Tbc, Val } from "../components/ui";
import { useContent, useTransitionNav } from "../context/contexts";
import NotFound from "./NotFound";

/** In the live site a field with no value is left out; in local dev it shows a [confirm] tag. */
const show = (v) => v != null || import.meta.env.DEV;

function MetaRow({ label, children }) {
  return (
    <div className="grid grid-cols-[6rem_1fr] md:grid-cols-1 gap-x-4 gap-y-1 py-3 border-b border-rule">
      <dt className="t-meta">{label}</dt>
      <dd className="t-body">{children}</dd>
    </div>
  );
}

function Block({ label, children, delay }) {
  return (
    <Reveal delay={delay} className="border-t border-ink pt-3">
      <h2 className="t-meta mb-4">{label}</h2>
      <div className="t-body text-[1.1875rem] md:text-[1.375rem] leading-snug space-y-4">{children}</div>
    </Reveal>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const { closeProject, wipeTo } = useTransitionNav();
  const { projects, works } = useContent();
  const L = works.labels;
  const i = projects.findIndex((p) => p.slug === slug);
  const p = projects[i];

  useEffect(() => {
    if (p) document.title = `${p.title} — Premchand`;
  }, [p]);

  if (!p) return <NotFound />;
  const next = projects[(i + 1) % projects.length];
  // the cover is already the banner, so the gallery shows the rest (all of them if there is no cover)
  const gallery = (p.shots ?? []).filter((s) => s.src !== p.cover);

  return (
    <article>
      <div className="pt-[var(--nav-h)]">
        <PosterFrame
          id={p.slug}
          cover={p.cover}
          data-banner
          className="w-full border-b border-ink"
          style={{ height: "clamp(280px, 56vh, 640px)" }}
        />
      </div>

      <div className="wrap pt-10 md:pt-16 pb-26">
        <header className="mb-16 md:mb-26">
          <Reveal as="p" className="t-meta mb-6">
            {p.num} — {p.tag}
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="t-title">{p.title}</h1>
          </Reveal>
          <Reveal as="p" delay={0.1} className="t-serif mt-6 max-w-[34ch] text-[1.5rem] md:text-[2.25rem] leading-[1.15]">
            {p.oneLiner}
          </Reveal>
          {p.chips?.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
              {p.chips.map((c, i) => (
                <Reveal key={c} delay={0.25 + i * 0.12} y={0} className={`chip ${i % 2 ? "chip--yellow" : ""}`}>
                  {c}
                </Reveal>
              ))}
            </div>
          )}
        </header>

        {gallery.length > 0 && (
          <div className="mb-16 md:mb-26 grid12 gap-y-6" aria-label="screenshots">
            {gallery.map((s, i) => (
              <Reveal
                key={s.src}
                as="figure"
                delay={i * 0.05}
                className={i === 0 ? "col-span-4 md:col-span-12" : "col-span-4 md:col-span-6"}
              >
                <img
                  src={s.src}
                  alt={s.alt}
                  loading={i === 0 ? "eager" : "lazy"}
                  className="w-full h-auto border border-ink bg-paper"
                />
                <figcaption className="t-meta mt-2">{s.alt}</figcaption>
              </Reveal>
            ))}
          </div>
        )}

        <div className="grid12 gap-y-16">
          <aside className="col-span-4 md:col-span-4">
            <dl className="md:sticky md:top-[calc(var(--nav-h)+24px)] border-t border-ink">
              {show(p.client) && (
                <MetaRow label={L.client}>
                  <Val value={p.client} what="client" />
                </MetaRow>
              )}
              {show(p.role) && (
                <MetaRow label={L.role}>
                  <Val value={p.role} what="role" />
                </MetaRow>
              )}
              {show(p.stack) && (
                <MetaRow label={L.stack}>{p.stack ? p.stack.join(", ") : <Tbc what="stack" />}</MetaRow>
              )}
              {show(p.status) && (
                <MetaRow label={L.status}>
                  {p.status ? (
                    <span className="inline-flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className={`block w-2 h-2 ${p.status === "live" ? "bg-red rounded-full" : "bg-ink"}`}
                      />
                      {p.status}
                    </span>
                  ) : (
                    <Tbc what="status" />
                  )}
                </MetaRow>
              )}
              {show(p.link || p.repo) && (
                <MetaRow label={L.links}>
                  <span className="flex flex-col gap-1">
                    {p.link && (
                      <a href={p.link} target="_blank" rel="noopener" className="underline underline-offset-4 decoration-red break-all">
                        live ↗
                      </a>
                    )}
                    {p.repo && (
                      <a href={p.repo} target="_blank" rel="noopener" className="underline underline-offset-4 decoration-red break-all">
                        code on github ↗
                      </a>
                    )}
                    {!p.link && !p.repo && <Tbc what="link" />}
                  </span>
                </MetaRow>
              )}
            </dl>
          </aside>

          <div className="col-span-4 md:col-start-6 md:col-span-7 space-y-16 md:space-y-26">
            {show(p.problem) && (
              <Block label={L.problem}>
                <p>
                  <Val value={p.problem} what="the problem" />
                </p>
              </Block>
            )}
            <Block label={L.built} delay={0.05}>
              <p>{p.built}</p>
              {p.twist && (
                <p className="border-l-2 border-red pl-4">{p.twist}</p>
              )}
            </Block>
            {p.ai && (
              <Block label={L.ai} delay={0.05}>
                <p className="border-l-2 border-red pl-4">{p.ai}</p>
              </Block>
            )}
            {p.decisions?.length > 0 && (
              <Block label={L.decisions} delay={0.05}>
                <ol className="space-y-3">
                  {p.decisions.map((d, i) => (
                    <li key={d} className="grid grid-cols-[2.5rem_1fr]">
                      <span className="t-meta pt-1.5">0{i + 1}</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ol>
              </Block>
            )}
            {show(p.result) && (
              <Block label={L.result} delay={0.1}>
                <p>
                  <Val value={p.result} what="the result" />
                </p>
              </Block>
            )}
          </div>
        </div>

        <div className="mt-16 md:mt-26">
          <RollButton variant="ghost" type="button" onClick={() => closeProject(p.slug)}>
            ← {L.back}
          </RollButton>
        </div>
      </div>

      <a
        href={`/work/${next.slug}`}
        data-cursor="view"
        onClick={(e) => {
          e.preventDefault();
          wipeTo(`/work/${next.slug}`);
        }}
        className="block border-t border-ink group"
      >
        <div className="wrap py-16 md:py-26">
          <p className="t-meta mb-6">
            {L.next} <span className="ml-2">{next.num}</span>
          </p>
          <p className="t-title transition-colors duration-300 group-hover:text-red">{next.title}</p>
        </div>
      </a>
    </article>
  );
}

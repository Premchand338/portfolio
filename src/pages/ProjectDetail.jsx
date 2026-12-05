import { useEffect } from "react";
import { useParams } from "react-router";
import PosterFrame from "../components/PosterFrame";
import { Reveal, RollButton, Tbc, Val } from "../components/ui";
import { useTransitionNav } from "../context/contexts";
import { projects, works } from "../data/content";
import NotFound from "./NotFound";

const L = works.labels;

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
  const i = projects.findIndex((p) => p.slug === slug);
  const p = projects[i];

  useEffect(() => {
    if (p) document.title = `${p.title} — Premchand`;
  }, [p]);

  if (!p) return <NotFound />;
  const next = projects[(i + 1) % projects.length];

  return (
    <article>
      <div className="pt-[var(--nav-h)]">
        <PosterFrame
          id={p.slug}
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
          <Reveal as="p" delay={0.1} className="t-body mt-6 text-[1.25rem] md:text-[1.5rem] leading-snug">
            {p.oneLiner}
          </Reveal>
        </header>

        <div className="grid12 gap-y-16">
          <aside className="col-span-4 md:col-span-4">
            <dl className="md:sticky md:top-[calc(var(--nav-h)+24px)] border-t border-ink">
              <MetaRow label={L.client}>
                <Val value={p.client} what="client" />
              </MetaRow>
              <MetaRow label={L.role}>
                <Val value={p.role} what="role" />
              </MetaRow>
              <MetaRow label={L.stack}>{p.stack ? p.stack.join(", ") : <Tbc what="stack" />}</MetaRow>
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
              <MetaRow label={L.links}>
                {p.link ? (
                  <a href={p.link} target="_blank" rel="noopener" className="underline underline-offset-4 decoration-red break-all">
                    {p.link.replace(/^https?:\/\//, "")} ↗
                  </a>
                ) : (
                  <Tbc what="link" />
                )}
              </MetaRow>
            </dl>
          </aside>

          <div className="col-span-4 md:col-start-6 md:col-span-7 space-y-16 md:space-y-26">
            <Block label={L.problem}>
              <p>
                <Val value={p.problem} what="the problem" />
              </p>
            </Block>
            <Block label={L.built} delay={0.05}>
              <p>{p.built}</p>
              {p.twist && (
                <p className="border-l-2 border-red pl-4">{p.twist}</p>
              )}
            </Block>
            <Block label={L.result} delay={0.1}>
              <p>
                <Val value={p.result} what="the result" />
              </p>
            </Block>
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

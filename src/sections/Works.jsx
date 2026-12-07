import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import SectionHead from "../components/SectionHead";
import PosterFrame from "../components/PosterFrame";
import HangingWall from "../components/HangingWall";
import { Tbc } from "../components/ui";
import { useContent, useTransitionNav } from "../context/contexts";
import { DUR, EASE_ENTER, isDesktopPointer } from "../lib/motion";

/** Filter keys match each project's `tag`; the labels come from the current language. */
const FILTER_KEYS = ["all", "client", "product", "experiment"];

const CARD_W = 320;
const CARD_H = 240;

/** Poster that trails the cursor (with lag) while a row is hovered. Desktop only. */
function useFollower(active) {
  const ref = useRef(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const [enabled] = useState(isDesktopPointer);

  useEffect(() => {
    if (!enabled) return;
    const onMove = (e) => {
      const flip = e.clientX + CARD_W + 40 > window.innerWidth;
      target.current = {
        x: flip ? e.clientX - CARD_W - 32 : e.clientX + 32,
        y: Math.min(window.innerHeight - CARD_H - 16, Math.max(16 + 56, e.clientY - CARD_H / 2)),
      };
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled]);

  useEffect(() => {
    if (!enabled || !active) return;
    pos.current = { ...target.current };
    let raf;
    const loop = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.14;
      pos.current.y += (target.current.y - pos.current.y) * 0.14;
      if (ref.current) ref.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [enabled, active]);

  return { ref, enabled };
}

export default function Works() {
  const { moreBuilds, projects, works, heads, ui } = useContent();
  const [filter, setFilter] = useState("all");
  const [hovered, setHovered] = useState(null);
  const { openProject } = useTransitionNav();
  const follower = useFollower(Boolean(hovered));
  const list = filter === "all" ? projects : projects.filter((p) => p.tag === filter);

  const onOpen = (e, slug) => {
    e.preventDefault();
    const card = follower.ref.current;
    const useCard = follower.enabled && hovered === slug && card;
    const rect = (useCard ? card : e.currentTarget).getBoundingClientRect();
    setHovered(null);
    openProject(slug, rect);
  };

  return (
    <section id="works" className="section wrap" aria-labelledby="works-title">
      <SectionHead num="03" title={<span id="works-title">{heads.works.title}</span>} line={works.line} chip={heads.works.chip} />

      <HangingWall projects={projects} onOpen={onOpen} ariaLabel={ui.wallLabel} />

      <div className="flex flex-wrap gap-2 mb-10" role="group" aria-label="filter projects">
        {FILTER_KEYS.map((f, fi) => {
          const on = f === filter;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(f)}
              className={`t-meta h-9 px-4 border border-ink inline-flex items-center gap-2 transition-colors duration-150 ${
                on ? "bg-ink text-paper" : "hover:bg-ink hover:text-paper"
              }`}
            >
              {on && <span aria-hidden="true" className="block w-1.5 h-1.5 bg-red" />}
              {works.filters[fi]}
            </button>
          );
        })}
      </div>

      <ol key={filter} className="border-t border-ink" onPointerLeave={() => setHovered(null)}>
        {list.map((p, i) => (
          <motion.li
            key={p.slug}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DUR.reveal, ease: EASE_ENTER, delay: i * 0.05 }}
          >
            <a
              href={`/work/${p.slug}`}
              data-row={p.slug}
              data-cursor="view"
              onClick={(e) => onOpen(e, p.slug)}
              onPointerEnter={() => setHovered(p.slug)}
              onFocus={() => setHovered(null)}
              className="work-row block border-b border-ink"
            >
              <span className="work-row__bar" aria-hidden="true" />
              <span className="work-row__inner grid12 gap-y-2 py-5 md:py-6 items-baseline">
                <span className="t-meta col-span-1">{p.num}</span>
                <span className="t-meta col-span-3 md:hidden text-right">{p.tag}</span>
                <span className="col-span-4 md:col-span-5 font-[family-name:var(--font-display)] uppercase leading-[0.95] text-[clamp(2rem,4.2vw,3.75rem)]">
                  {p.title}
                </span>
                <span className="hidden md:block t-meta md:col-span-1">{p.tag}</span>
                <span className="col-span-4 md:col-span-4 t-body">
                  {p.oneLiner}
                  <span className="block t-meta mt-1">
                    {p.stack ? p.stack.join(" · ") : <Tbc what="stack" />}
                  </span>
                </span>
                <PosterFrame id={p.slug} cover={p.cover} aria-hidden="true" className="col-span-4 md:hidden mt-3 aspect-[16/10] border border-ink" />
                <span className="hidden md:block md:col-span-1 text-right t-h3" aria-hidden="true">
                  →
                </span>
              </span>
            </a>
          </motion.li>
        ))}
      </ol>

      {filter === "all" && (
        <div className="mt-16 md:mt-26 grid12 gap-y-4">
          <h3 className="t-meta col-span-4 md:col-span-3">{moreBuilds.title}</h3>
          <ul className="col-span-4 md:col-span-9 border-t border-ink">
            {moreBuilds.items.map((b) => (
              <li key={b.title} className="grid grid-cols-1 md:grid-cols-[16rem_1fr] gap-x-6 gap-y-1 py-3 border-b border-rule">
                <span className="t-h3">
                  {b.link ? (
                    <a href={b.link} target="_blank" rel="noopener" className="underline underline-offset-4 decoration-red">
                      {b.title} ↗
                    </a>
                  ) : (
                    b.title
                  )}
                </span>
                <span className="t-body">{b.line}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {follower.enabled && (
        <div
          ref={follower.ref}
          aria-hidden="true"
          className="fixed left-0 top-0 z-[45] pointer-events-none"
          style={{
            width: CARD_W,
            height: CARD_H,
            opacity: hovered ? 1 : 0,
            transition: "opacity 300ms var(--ease-main)",
          }}
        >
          {projects.map((p) => (
            <PosterFrame
              key={p.slug}
              id={p.slug}
              cover={p.cover}
              className="absolute inset-0 border border-ink"
              style={{ opacity: hovered === p.slug ? 1 : 0, transition: "opacity 150ms linear" }}
            />
          ))}
        </div>
      )}
    </section>
  );
}

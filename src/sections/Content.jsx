import { useLayoutEffect, useRef } from "react";
import SectionHead from "../components/SectionHead";
import { ContentPoster } from "../components/posters";
import ClipFrame from "../components/ClipFrame";
import { Tbc } from "../components/ui";
import { gsap } from "../lib/motion";
import { useContent } from "../context/contexts";

/**
 * Poster cards in a horizontal strip. Desktop: vertical scroll drives the strip sideways
 * (GSAP ScrollTrigger pin). Mobile / reduced motion: native swipe with snap.
 */
export default function Content() {
  const { content, heads, ui } = useContent();
  const pinRef = useRef(null);
  const trackRef = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const track = trackRef.current;
      const distance = () => Math.max(0, track.scrollWidth - track.clientWidth);
      gsap.to(track.firstElementChild, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top top+=56",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="content" className="section" aria-labelledby="content-title">
      <div className="wrap">
        <SectionHead num="05" title={<span id="content-title">{heads.content.title}</span>} line={content.line} chip={heads.content.chip} />
      </div>

      <div ref={pinRef} className="md:h-[calc(100svh-56px)] md:flex md:items-center">
        <div
          ref={trackRef}
          className="w-full overflow-x-auto md:overflow-hidden snap-x snap-mandatory md:snap-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <ul className="flex gap-4 md:gap-6 px-[4vw] w-max">
            {content.items.map((c, i) => (
              <li
                key={c.id}
                className="snap-start shrink-0 w-[78vw] sm:w-[52vw] md:w-[min(30vw,420px)] border border-ink flex flex-col"
              >
                <div className="poster-frame aspect-[4/5] border-b border-ink">
                  {c.clip ? (
                    <ClipFrame {...c.clip} {...ui.clip} />
                  ) : (
                    <ContentPoster id={c.id} />
                  )}
                </div>
                <div className="p-4 md:p-6 flex flex-col gap-3 flex-1">
                  <span className="t-meta">0{i + 1}</span>
                  <h3 className="t-h3">{c.title}</h3>
                  <p className="t-body">{c.line}</p>
                  {c.hasLink && (
                    <p className="mt-auto pt-2 t-meta">
                      {c.link ? (
                        <a href={c.link} target="_blank" rel="noopener" className="underline underline-offset-4">
                          watch ↗
                        </a>
                      ) : (
                        <Tbc what="instagram link" />
                      )}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

import { motion, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import PosterFrame from "./PosterFrame";

/* Each poster has its own paper colour, so neighbours contrast. */
const TONES = ["band--invert", "band--violet", "band--yellow", "", "band--violet", "band--invert"];
/* Strings of different lengths, so the row reads as hung by hand. */
const STRING = [56, 84, 64, 92, 60, 78];

/**
 * One poster on its string. It sways on its own (neighbours in opposite directions:
 * clockwise / anticlockwise), swings harder when the page is scrolled fast, then settles.
 */
function Hung({ p, i, swing, onOpen, label }) {
  const dir = i % 2 === 0 ? 1 : -1;
  const rotate = useTransform(swing, (v) => Math.max(-14, Math.min(14, v * 0.006 * dir)));
  const chip = p.chips?.[0];
  return (
    <motion.li className="hang relative shrink-0 snap-center" style={{ rotate }}>
      <div className={`hang__sway ${dir > 0 ? "hang__sway--cw" : "hang__sway--ccw"}`} style={{ animationDuration: `${4.2 + (i % 3) * 0.9}s` }}>
        {/* string + clip */}
        <span aria-hidden="true" className="block mx-auto w-px bg-ink" style={{ height: STRING[i % STRING.length] }} />
        <span aria-hidden="true" className="block mx-auto -mt-1 w-7 h-4 bg-ink rounded-[3px] relative z-10">
          <span className="absolute inset-x-1.5 top-1 h-1 rounded-full bg-yellow" />
        </span>

        <a
          href={`/work/${p.slug}`}
          data-cursor="view"
          onClick={(e) => onOpen(e, p.slug)}
          className={`hang__card band ${TONES[i % TONES.length]} block -mt-2 w-[64vw] sm:w-[260px] lg:w-full shadow-[0_22px_40px_-18px_rgb(0_0_0/0.5)]`}
          aria-label={`${p.title}: ${p.oneLiner}`}
        >
          <span className="band__bg" aria-hidden="true" />
          <span className="block p-3 pb-4">
            {/* the product, in a browser-style frame */}
            <span className="block border border-ink bg-paper">
              <span aria-hidden="true" className="flex gap-1 px-2 py-1.5 border-b border-ink">
                <i className="block w-1.5 h-1.5 rounded-full bg-ink" />
                <i className="block w-1.5 h-1.5 rounded-full bg-ink opacity-60" />
                <i className="block w-1.5 h-1.5 rounded-full bg-ink opacity-30" />
              </span>
              <PosterFrame id={p.slug} cover={p.cover} className="aspect-[4/3]" />
            </span>
            <span className="flex items-baseline justify-between mt-3 t-meta">
              <span>{p.num}</span>
              <span>{label(p.tag)}</span>
            </span>
            <span className="block mt-1 font-[family-name:var(--font-display)] uppercase leading-[0.95] text-[clamp(1.5rem,2vw,1.9rem)]">
              {p.title}
            </span>
            {chip && <span className="chip mt-3 !text-[0.95rem]">{chip}</span>}
          </span>
        </a>
      </div>
    </motion.li>
  );
}

/** A rail across the Works section with every project poster hanging from it. */
export default function HangingWall({ projects, onOpen, label = (t) => t, ariaLabel = "projects, hung on a rail" }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const swing = useSpring(reduce ? 0 : velocity, { stiffness: 60, damping: 9, mass: 0.6 });

  return (
    // overflow-x-clip: a poster swinging at the edge must not make the page scroll sideways
    <div className="relative mb-16 md:mb-24 -mx-[4vw] md:mx-0 overflow-x-clip">
      <div aria-hidden="true" className="absolute left-0 right-0 top-0 h-[3px] bg-ink rounded-full" />
      <ul
        className="flex lg:grid lg:grid-cols-6 gap-6 lg:gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory px-[4vw] md:px-0 pb-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label={ariaLabel}
      >
        {projects.map((p, i) => (
          <Hung key={p.slug} p={p} i={i} swing={swing} onOpen={onOpen} label={label} />
        ))}
      </ul>
    </div>
  );
}

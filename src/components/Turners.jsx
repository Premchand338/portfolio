import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/** Outline of a spur gear centred on 0,0. */
function gearPath(teeth, r, depth = 10) {
  const pts = [];
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const at = (angle, radius) => `${(Math.cos(angle) * radius).toFixed(2)},${(Math.sin(angle) * radius).toFixed(2)}`;
    pts.push(at(a, r - depth), at(a + step * 0.12, r), at(a + step * 0.42, r), at(a + step * 0.54, r - depth));
  }
  return `M${pts.join("L")}Z`;
}

/**
 * Two meshing gears: the first turns clockwise, the second anticlockwise, both driven by
 * scrolling through the section — "bpo" drives "builder".
 */
export function Gears({ a = "bpo", b = "builder", className = "" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const big = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 300]);
  // 18 teeth drive 12 teeth: the small one turns 1.5x as fast, the other way
  const small = useTransform(big, (v) => -v * 1.5 + 10);
  return (
    <div ref={ref} aria-hidden="true" className={`relative ${className}`}>
      <svg viewBox="0 0 300 210" className="w-full h-auto">
        <motion.g style={{ rotate: big, x: 110, y: 105 }}>
          <path d={gearPath(18, 92, 12)} className="f-red" />
          <circle r="26" className="f-paper" />
          <circle r="8" className="f-ink" />
        </motion.g>
        <motion.g style={{ rotate: small, x: 236, y: 105 }}>
          <path d={gearPath(12, 58, 12)} className="f-ink" />
          <circle r="16" className="f-paper" />
          <circle r="5" className="f-red" />
        </motion.g>
      </svg>
      <div className="absolute inset-x-0 -bottom-1 flex justify-between t-meta px-[16%]">
        <span>↻ {a}</span>
        <span>{b} ↺</span>
      </div>
    </div>
  );
}

/**
 * A clock face whose hand turns clockwise as you scroll down the section
 * (and back when you scroll up): time moving along the path.
 */
export function ClockDial({ marks = ["2016", "2020", "2025", "now"], className = "" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.1"] });
  const hand = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-40, 300]);
  const minute = useTransform(hand, (v) => v * 4);
  return (
    <div ref={ref} aria-hidden="true" className={className}>
      <svg viewBox="-110 -110 220 220" className="w-full h-auto">
        <circle r="100" className="f-paper s-ink" />
        {Array.from({ length: 60 }, (_, i) => (
          <line key={i} x1="0" y1={i % 5 ? -92 : -84} x2="0" y2="-98" className="s-ink" transform={`rotate(${i * 6})`} />
        ))}
        {marks.map((m, i) => {
          const ang = (i / marks.length) * Math.PI * 2 - Math.PI / 2;
          return (
            <text key={m} x={Math.cos(ang) * 64} y={Math.sin(ang) * 64 + 4} textAnchor="middle" className="f-ink" style={{ fontFamily: "var(--font-mono)", fontSize: 11 }}>
              {m}
            </text>
          );
        })}
        <motion.line x1="0" y1="10" x2="0" y2="-78" className="s-ink" strokeWidth="2" style={{ rotate: minute }} />
        <motion.g style={{ rotate: hand }}>
          <line x1="0" y1="12" x2="0" y2="-56" stroke="var(--red)" strokeWidth="6" strokeLinecap="round" />
        </motion.g>
        <circle r="7" className="f-ink" />
      </svg>
    </div>
  );
}

/** A round stamp whose text ring turns anticlockwise, forever (stops for reduced motion). */
export function Stamp({ text = "open to work · reply fast · ", center = "★", className = "relative" }) {
  // className sets the position (e.g. "absolute right-0"); it must not also say "relative"
  return (
    <div aria-hidden="true" className={className}>
      <svg viewBox="0 0 200 200" className="orbit-spin-ccw w-full h-full">
        <defs>
          <path id="stamp-path" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <circle cx="100" cy="100" r="96" className="f-none s-ink" />
        <circle cx="100" cy="100" r="60" className="f-none s-ink" />
        <text className="f-ink" style={{ fontFamily: "var(--font-mono)", fontSize: 13, letterSpacing: 3, textTransform: "uppercase" }}>
          <textPath href="#stamp-path">{text + text}</textPath>
        </text>
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-[2.5rem] text-yellow">{center}</span>
    </div>
  );
}

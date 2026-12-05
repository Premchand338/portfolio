import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { EASE_MAIN, isDesktopPointer, prefersReducedMotion } from "../lib/motion";

// ~8 shapes. Each flies in along ONE axis, then shifts 4–12px on that same axis with the cursor.
const half = (cx, cy, r) => `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy} Z`;

const shapes = [
  { axis: "y", from: -140, depth: 6, el: <rect x="24" y="196" width="168" height="168" className="f-ink" /> },
  { axis: "x", from: 160, depth: 9, el: <circle cx="258" cy="150" r="114" className="f-red" /> },
  { axis: "x", from: -160, depth: 12, el: <polygon points="24,24 168,24 24,168" className="f-ink" /> },
  { axis: "y", from: 140, depth: 10, el: <path d={half(300, 376, 76)} className="f-yellow" /> },
  { axis: "y", from: -120, depth: 8, el: <path d="M 376 24 L 376 132 A 108 108 0 0 1 268 24 Z" className="f-ink" /> },
  {
    axis: "x",
    from: 140,
    depth: 4,
    el: (
      <g>
        {[220, 236, 252, 268, 284].map((y) => (
          <line key={y} x1="212" y1={y} x2="376" y2={y} className="s-ink" />
        ))}
      </g>
    ),
  },
  {
    axis: "y",
    from: 120,
    depth: 5,
    el: (
      <g>
        {Array.from({ length: 16 }, (_, i) => (
          <circle key={`d${i}`} cx={224 + (i % 4) * 20} cy={316 + Math.floor(i / 4) * 16} r="2.5" className="f-ink" />
        ))}
      </g>
    ),
  },
  { axis: "x", from: -140, depth: 11, el: <rect x="166" y="170" width="44" height="44" className="f-yellow" /> },
];

export default function HeroArt({ ready }) {
  const svgRef = useRef(null);

  useEffect(() => {
    if (!isDesktopPointer() || prefersReducedMotion()) return;
    const svg = svgRef.current;
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let raf;
    const loop = () => {
      cur.x += (target.x - cur.x) * 0.08;
      cur.y += (target.y - cur.y) * 0.08;
      svg.style.setProperty("--px", cur.x.toFixed(4));
      svg.style.setProperty("--py", cur.y.toFixed(4));
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 400 400"
      className="w-full h-auto overflow-visible"
      aria-hidden="true"
      focusable="false"
      style={{ "--px": 0, "--py": 0 }}
    >
      {shapes.map((s, i) => {
        const off = s.axis === "x" ? { x: s.from } : { y: s.from };
        const zero = s.axis === "x" ? { x: 0 } : { y: 0 };
        const par =
          s.axis === "x"
            ? `translate(calc(var(--px) * ${s.depth}px), 0)`
            : `translate(0, calc(var(--py) * ${s.depth}px))`;
        return (
          <motion.g
            key={i}
            initial={{ ...off, opacity: 0 }}
            animate={ready ? { ...zero, opacity: 1 } : { ...off, opacity: 0 }}
            transition={{ duration: 0.9, ease: EASE_MAIN, delay: 0.25 + i * 0.05 }}
          >
            <g style={{ transform: par }}>{s.el}</g>
          </motion.g>
        );
      })}
    </svg>
  );
}

import { useEffect, useRef, useState } from "react";
import { animate, motion } from "framer-motion";
import { useContent, useUI } from "../context/contexts";
import { EASE_MAIN } from "../lib/motion";
import { startScroll, stopScroll } from "../lib/smooth";

const COUNT_MS = 850;
const pad = (n) => String(n).padStart(3, "0");

/**
 * Once per session, ≤1.6s: counter 000 → 100 while grid lines draw in from the top,
 * then the counter's red square expands to wipe the screen and reveal the hero.
 */
export default function Preloader() {
  const { introDone, setIntroDone, markIntroSeen } = useUI();
  const { ui } = useContent();
  const [gone, setGone] = useState(introDone);
  const [n, setN] = useState(0);
  const rootRef = useRef(null);
  const squareRef = useRef(null);

  useEffect(() => {
    if (gone) return;
    markIntroSeen();
    stopScroll();
    document.documentElement.style.overflow = "hidden";
    let raf;
    let cancelled = false;
    const start = performance.now();

    const finish = async () => {
      const sq = squareRef.current;
      const r = sq.getBoundingClientRect();
      const reach = Math.hypot(window.innerWidth, window.innerHeight) * 2;
      await animate(sq, { scale: reach / r.width }, { duration: 0.3, ease: EASE_MAIN });
      if (cancelled) return;
      setIntroDone(true);
      document.documentElement.style.overflow = "";
      startScroll();
      await animate(rootRef.current, { y: "-100%" }, { duration: 0.4, ease: EASE_MAIN });
      if (!cancelled) setGone(true);
    };

    const tick = (t) => {
      const p = Math.min(1, (t - start) / COUNT_MS);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else finish();
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      document.documentElement.style.overflow = "";
      startScroll();
    };
  }, [gone, markIntroSeen, setIntroDone]);

  if (gone) return null;

  return (
    <div ref={rootRef} className="fixed inset-0 z-[100] bg-paper overflow-hidden" aria-hidden="true">
      <div className="wrap h-full grid12">
        {Array.from({ length: 12 }, (_, i) => (
          <motion.div
            key={i}
            className={`h-full border-l border-rule ${i === 11 ? "border-r" : ""} ${i >= 4 ? "hidden md:block" : ""}`}
            style={{ originY: 0 }}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.6, ease: EASE_MAIN, delay: i * 0.04 }}
          />
        ))}
      </div>
      <p className="absolute left-[4vw] bottom-6 t-meta">{ui.preloaderCaption}</p>
      <div className="absolute right-[4vw] bottom-6 flex items-center gap-3">
        <span className="t-meta text-[1rem] tabular-nums">{pad(n)}</span>
        <span ref={squareRef} className="block w-3 h-3 bg-red" />
      </div>
    </div>
  );
}

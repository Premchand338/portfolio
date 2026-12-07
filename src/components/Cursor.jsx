import { useEffect, useRef, useState } from "react";
import { isDesktopPointer, prefersReducedMotion } from "../lib/motion";
import { useContent } from "../context/contexts";

/**
 * Small ink square that follows the pointer. Over [data-cursor="view"] it grows into a
 * red circle reading VIEW. Uses difference blending, so it inverts over red. Desktop only.
 */
export default function Cursor() {
  const { ui } = useContent();
  const ref = useRef(null);
  const [enabled] = useState(isDesktopPointer);
  const [mode, setMode] = useState("dot");
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add("has-cursor");
    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    const k = prefersReducedMotion() ? 1 : 0.22;
    let raf;

    const loop = () => {
      pos.x += (target.x - pos.x) * k;
      pos.y += (target.y - pos.y) * k;
      if (ref.current) ref.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      setHidden(false);
    };
    const onOver = (e) => {
      const v = e.target.closest?.('[data-cursor="view"]');
      setMode(v ? "view" : "dot");
    };
    const onLeave = () => setHidden(true);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const view = mode === "view";
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="fixed left-0 top-0 z-[95] pointer-events-none"
      style={{ mixBlendMode: view ? "normal" : "difference", opacity: hidden ? 0 : 1 }}
    >
      <div
        className="flex items-center justify-center"
        style={{
          width: 88,
          height: 88,
          marginLeft: -44,
          marginTop: -44,
          borderRadius: view ? "50%" : 0,
          background: view ? "var(--red)" : "#ffffff",
          transform: view ? "scale(1)" : "scale(0.125)",
          transition:
            "transform 300ms var(--ease-main), border-radius 300ms var(--ease-main), background-color 150ms linear",
        }}
      >
        <span
          className="t-meta text-[#F2F0EB]"
          style={{ opacity: view ? 1 : 0, transition: "opacity 150ms linear" }}
        >
          {ui.cursorView}
        </span>
      </div>
    </div>
  );
}

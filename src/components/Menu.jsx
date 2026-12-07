import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useContent, useTransitionNav, useUI } from "../context/contexts";
import { DUR, EASE_MAIN, STAGGER } from "../lib/motion";
import { startScroll, stopScroll } from "../lib/smooth";
import { LangToggle, ThemeToggle } from "./Nav";
import { RollLink } from "./ui";

const istFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

function useIST(active) {
  const [now, setNow] = useState(() => istFormat.format(new Date()));
  useEffect(() => {
    if (!active) return;
    setNow(istFormat.format(new Date()));
    const t = setInterval(() => setNow(istFormat.format(new Date())), 1000);
    return () => clearInterval(t);
  }, [active]);
  return now;
}

/** Full-screen red overlay with huge numbered links (§5). */
export default function Menu() {
  const { menuOpen, setMenuOpen } = useUI();
  const { goToSection } = useTransitionNav();
  const { sections, ui } = useContent();
  const dialogRef = useRef(null);
  const time = useIST(menuOpen);

  const close = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    stopScroll();
    document.documentElement.style.overflow = "hidden";
    const dialog = dialogRef.current;
    dialog?.querySelector("[data-autofocus]")?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setMenuOpen(false);
        return;
      }
      if (e.key !== "Tab" || !dialog) return;
      const items = [...dialog.querySelectorAll("a, button")];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("keydown", onKey, true);
      document.documentElement.style.overflow = "";
      startScroll();
      document.getElementById("menu-button")?.focus({ preventScroll: true });
    };
  }, [menuOpen, setMenuOpen]);

  const onLink = (e, id) => {
    e.preventDefault();
    close();
    setTimeout(() => goToSection(id), 80);
  };

  return (
    <AnimatePresence>
      {menuOpen && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="menu"
          className="fixed inset-0 z-[60] bg-[#7a1ff2] text-[#F2F0EB] flex flex-col"
          initial={{ y: "-100%" }}
          animate={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: DUR.reveal, ease: EASE_MAIN }}
        >
          <div className="h-[var(--nav-h)] border-b border-[#F2F0EB] shrink-0">
            <div className="wrap h-full flex items-center justify-between">
              <span className="t-meta">PREMCHAND</span>
              <RollLink as="button" type="button" className="t-meta" onClick={close} data-autofocus>
                {ui.nav.close}
              </RollLink>
            </div>
          </div>

          <nav aria-label="sections" className="wrap flex-1 min-h-0 flex flex-col justify-center py-6 md:py-10 overflow-hidden">
            <ol className="space-y-1 md:space-y-2">
              {sections.map((s, i) => (
                <li key={s.id} className="mask">
                  <motion.a
                    href={`/#${s.id}`}
                    onClick={(e) => onLink(e, s.id)}
                    className="menu-link group flex items-baseline gap-4 md:gap-8"
                    initial={{ y: "105%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: DUR.reveal, ease: EASE_MAIN, delay: 0.25 + i * STAGGER }}
                  >
                    <span className="menu-link__num t-meta w-8">{s.num}</span>
                    <span className="font-[family-name:var(--font-display)] uppercase leading-[0.95] text-[min(clamp(2.75rem,8vw,7.5rem),calc((100svh_-_220px)_/_6.4))]">
                      {s.title}
                    </span>
                  </motion.a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="wrap pb-6 flex items-center justify-between gap-4 shrink-0">
            <span className="flex gap-5 [&_.decoration-red]:decoration-[#FFD33D]">
              <LangToggle />
              <ThemeToggle />
            </span>
            <p className="t-meta bg-[#F2F0EB] text-[#111111] px-3 py-2 tabular-nums">
              {ui.menuCorner} — {time} IST
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

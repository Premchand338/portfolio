import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useTransitionNav, useUI } from "../context/contexts";
import { DUR, EASE_MAIN } from "../lib/motion";
import { scrollToY } from "../lib/smooth";
import { projects, sections, site } from "../data/content";
import { RollLink } from "./ui";

/** Tracks which numbered section is under the middle of the viewport. */
function useActiveSection(enabled) {
  const [active, setActive] = useState(sections[0]);
  useEffect(() => {
    if (!enabled) return;
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(sections.find((s) => s.id === e.target.id));
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [enabled]);
  return active;
}

export function ThemeToggle({ className = "" }) {
  const { theme, toggleTheme } = useUI();
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`t-meta inline-flex gap-1 ${className}`}
      aria-label={`switch to ${next} theme`}
    >
      <span className={theme === "light" ? "underline decoration-red decoration-2 underline-offset-4" : ""}>light</span>
      <span aria-hidden="true">/</span>
      <span className={theme === "dark" ? "underline decoration-red decoration-2 underline-offset-4" : ""}>dark</span>
    </button>
  );
}

export default function Nav() {
  const { pathname } = useLocation();
  const { setMenuOpen, menuOpen } = useUI();
  const { wipeTo } = useTransitionNav();
  const isHome = pathname === "/";
  const active = useActiveSection(isHome);

  // episode breadcrumb, as in the show: "वसुंधरा · ep · the art of design"
  let label = `ep ${active.num} · ${active.title.toLowerCase()}`;
  if (pathname.startsWith("/work/")) {
    const p = projects.find((x) => `/work/${x.slug}` === pathname);
    label = p ? `case ${p.num.replace("P.", "")} · ${p.title.toLowerCase()}` : "404";
  } else if (pathname === "/cv") {
    label = "ep cv · resume";
  } else if (!isHome) {
    label = "404";
  }

  const onLogo = (e) => {
    e.preventDefault();
    if (isHome) scrollToY(0);
    else wipeTo("/");
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-[var(--nav-h)] bg-paper border-b border-ink">
      <div className="wrap h-full grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_1fr] items-center gap-4">
        <a href="/" onClick={onLogo} className="t-meta justify-self-start">
          <span className="roll">
            <span className="roll__label">PREMCHAND</span>
            <span className="roll__label roll__label--dup" aria-hidden="true">PREMCHAND</span>
          </span>
        </a>

        <div className="hidden md:block t-meta text-red overflow-hidden h-[1.4em]" aria-live="polite">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={label}
              className="block whitespace-nowrap"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ duration: DUR.ui, ease: EASE_MAIN }}
            >
              {label}
            </motion.span>
          </AnimatePresence>
        </div>

        <nav aria-label="primary" className="justify-self-end flex items-center gap-4 sm:gap-6 t-meta">
          <RollLink
            as="button"
            type="button"
            id="menu-button"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            menu
          </RollLink>
          <RollLink
            href={site.cvPage}
            onClick={(e) => {
              e.preventDefault();
              if (pathname !== site.cvPage) wipeTo(site.cvPage);
            }}
          >
            cv →
          </RollLink>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

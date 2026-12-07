import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useContent, useLang, useTransitionNav, useUI } from "../context/contexts";
import { DUR, EASE_MAIN } from "../lib/motion";
import { scrollToY } from "../lib/smooth";
import { sections as SECTION_IDS } from "../data/content";
import { RollLink } from "./ui";

/** Tracks which numbered section is under the middle of the viewport (by id). */
function useActiveSection(enabled) {
  const [active, setActive] = useState(SECTION_IDS[0].id);
  useEffect(() => {
    if (!enabled) return;
    const els = SECTION_IDS.map((s) => document.getElementById(s.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [enabled]);
  return active;
}

const on = "underline decoration-red decoration-2 underline-offset-4";

export function ThemeToggle({ className = "" }) {
  const { theme, toggleTheme } = useUI();
  const { ui } = useContent();
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button type="button" onClick={toggleTheme} className={`t-meta inline-flex gap-1 ${className}`} aria-label={`switch to ${next} theme`}>
      <span className={theme === "light" ? on : ""}>{ui.nav.light}</span>
      <span aria-hidden="true">/</span>
      <span className={theme === "dark" ? on : ""}>{ui.nav.dark}</span>
    </button>
  );
}

/** EN / हिं — switches the whole site (except the CV page) between English and Hindi. */
export function LangToggle({ className = "" }) {
  const { lang, toggleLang } = useLang();
  const { ui } = useContent();
  return (
    <button
      type="button"
      onClick={toggleLang}
      className={`t-meta inline-flex gap-1 ${className}`}
      aria-label={lang === "hi" ? "Switch to English" : "हिंदी में देखें"}
    >
      <span className={lang === "en" ? on : ""} lang="en">{ui.lang.en}</span>
      <span aria-hidden="true">/</span>
      <span className={lang === "hi" ? on : ""} lang="hi">{ui.lang.hi}</span>
    </button>
  );
}

export default function Nav() {
  const { pathname } = useLocation();
  const { setMenuOpen, menuOpen } = useUI();
  const { wipeTo } = useTransitionNav();
  const { projects, sections, ui } = useContent();
  const isHome = pathname === "/";
  const activeId = useActiveSection(isHome);
  const active = sections.find((s) => s.id === activeId) ?? sections[0];

  // episode breadcrumb, as in the show: "वसुंधरा · ep · the art of design"
  let label = `${ui.nav.ep} ${active.num} · ${active.title.toLowerCase()}`;
  if (pathname.startsWith("/work/")) {
    const p = projects.find((x) => `/work/${x.slug}` === pathname);
    label = p ? `${ui.nav.case} ${p.num.replace("P.", "")} · ${p.title.toLowerCase()}` : "404";
  } else if (pathname === "/cv") {
    label = ui.nav.cvCrumb;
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
      <div className="wrap h-full grid grid-cols-[auto_1fr] md:grid-cols-[1fr_auto_1fr] items-center gap-4">
        <a href="/" onClick={onLogo} className="t-meta justify-self-start">
          <span className="roll">
            <span className="roll__label">PREMCHAND</span>
            <span className="roll__label roll__label--dup" aria-hidden="true">PREMCHAND</span>
          </span>
        </a>

        <div className="hidden md:block t-meta text-red overflow-hidden h-[1.6em]" aria-live="polite">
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

        <nav aria-label="primary" className="justify-self-end flex items-center gap-3 sm:gap-6 t-meta">
          <RollLink
            as="button"
            type="button"
            id="menu-button"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            {ui.nav.menu}
          </RollLink>
          <RollLink
            href="/cv"
            onClick={(e) => {
              e.preventDefault();
              if (pathname !== "/cv") wipeTo("/cv");
            }}
          >
            {ui.nav.cv}
          </RollLink>
          <LangToggle />
          <ThemeToggle className="hidden sm:inline-flex" />
        </nav>
      </div>
    </header>
  );
}

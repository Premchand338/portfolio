import { useCallback, useEffect, useMemo, useState } from "react";
import { UIContext } from "./contexts";
import { prefersReducedMotion } from "../lib/motion";

const INTRO_KEY = "pc-intro";

function introAlreadySeen() {
  if (prefersReducedMotion()) return true;
  try {
    return sessionStorage.getItem(INTRO_KEY) === "1";
  } catch {
    return false;
  }
}

export default function UIProvider({ children }) {
  const [introDone, setIntroDone] = useState(introAlreadySeen);
  const [gridOn, setGridOn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute("data-theme") || "light"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#111111" : "#F2F0EB");
    try {
      localStorage.setItem("pc-theme", theme);
    } catch {
      /* storage blocked — theme still works for this visit */
    }
  }, [theme]);

  const markIntroSeen = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* ignore */
    }
  }, []);

  const showToast = useCallback((text) => setToast({ text, id: Date.now() }), []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 1600);
    return () => clearTimeout(t);
  }, [toast]);

  const value = useMemo(
    () => ({
      introDone,
      setIntroDone,
      markIntroSeen,
      gridOn,
      toggleGrid: () => setGridOn((g) => !g),
      menuOpen,
      setMenuOpen,
      toast,
      showToast,
      theme,
      toggleTheme: () => setTheme((t) => (t === "dark" ? "light" : "dark")),
    }),
    [introDone, markIntroSeen, gridOn, menuOpen, toast, showToast, theme]
  );

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

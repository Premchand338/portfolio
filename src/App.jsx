import { useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import { MotionConfig } from "framer-motion";
import UIProvider from "./context/UIProvider";
import TransitionProvider from "./context/TransitionProvider";
import { useTransitionNav, useUI } from "./context/contexts";
import { initSmooth } from "./lib/smooth";
import { sections } from "./data/content";
import Nav from "./components/Nav";
import Menu from "./components/Menu";
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";
import GridOverlay from "./components/GridOverlay";
import Cursor from "./components/Cursor";
import ScrollProgress from "./components/ScrollProgress";
import Toast from "./components/Toast";
import Home from "./pages/Home";
import ProjectDetail from "./pages/ProjectDetail";
import CV from "./pages/CV";
import NotFound from "./pages/NotFound";

/** 1–6 jump to sections, G toggles the grid. (Esc is handled by the menu.) */
function useKeyboard() {
  const { toggleGrid, menuOpen } = useUI();
  const { goToSection } = useTransitionNav();
  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      const t = e.target;
      if (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
      if (e.key === "g" || e.key === "G") {
        toggleGrid();
        return;
      }
      if (menuOpen) return;
      const n = Number(e.key);
      if (n >= 1 && n <= sections.length) goToSection(sections[n - 1].id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggleGrid, goToSection, menuOpen]);
}

function Shell() {
  useKeyboard();
  useEffect(() => initSmooth(), []);

  return (
    <>
      <a href="#main" className="skip-link t-meta">
        skip to content
      </a>
      <ScrollProgress />
      <Nav />
      <Menu />
      <main id="main" tabIndex={-1} className="outline-none">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/:slug" element={<ProjectDetail />} />
          <Route path="/cv" element={<CV />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <GridOverlay />
      <Toast />
      <Cursor />
      <Preloader />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <UIProvider>
          <TransitionProvider>
            <Shell />
          </TransitionProvider>
        </UIProvider>
      </MotionConfig>
    </BrowserRouter>
  );
}

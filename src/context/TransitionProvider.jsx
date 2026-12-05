import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { animate } from "framer-motion";
import { TransitionContext } from "./contexts";
import { EASE_MAIN, DUR, frames, prefersReducedMotion, ScrollTrigger } from "../lib/motion";
import { NAV_H, bannerHeight, scrollToSection, scrollToY } from "../lib/smooth";
import PosterFrame from "../components/PosterFrame";

/**
 * Owns every route change so they can be choreographed:
 *  - wipeTo:        red panel wipes left → right between routes (§4.6)
 *  - openProject:   the hovered poster expands to full width, then the page loads (§4.5)
 *  - closeProject:  the reverse — poster shrinks back into its row in the index
 */
export default function TransitionProvider({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const panelRef = useRef(null);
  const overlayRef = useRef(null);
  const busy = useRef(false);
  const internal = useRef(false);
  const homeScrollY = useRef(null);
  const [overlaySlug, setOverlaySlug] = useState(null);

  const routeCommitted = useRef(null);

  // Resolves once the new route has actually rendered (the router commits in a transition,
  // so a fixed number of frames is not enough). Falls back after 1.5s.
  const go = useCallback(
    (path, state) =>
      new Promise((resolve) => {
        internal.current = true;
        const t = setTimeout(resolve, 1500);
        routeCommitted.current = () => {
          clearTimeout(t);
          resolve();
        };
        navigate(path, { state });
      }),
    [navigate]
  );

  useEffect(() => {
    if (internal.current) {
      internal.current = false;
      routeCommitted.current?.();
      routeCommitted.current = null;
      return;
    }
    // Browser back / forward (not initiated by us): jump to the top of the new page.
    scrollToY(0, { immediate: true });
  }, [location.key]);

  const afterRouteChange = async (section) => {
    await frames(1);
    if (section) scrollToSection(section, { immediate: true });
    else scrollToY(0, { immediate: true });
    ScrollTrigger.refresh();
  };

  const wipeTo = useCallback(
    async (path, { section } = {}) => {
      if (busy.current) return;
      if (path === "/" || path.startsWith("/?")) homeScrollY.current = null;
      if (prefersReducedMotion()) {
        await go(path, section ? { section } : undefined);
        await afterRouteChange(section);
        return;
      }
      busy.current = true;
      const panel = panelRef.current;
      panel.style.transformOrigin = "left center";
      await animate(panel, { scaleX: [0, 1] }, { duration: DUR.page / 2, ease: EASE_MAIN });
      await go(path, section ? { section } : undefined);
      await afterRouteChange(section);
      panel.style.transformOrigin = "right center";
      await animate(panel, { scaleX: [1, 0] }, { duration: DUR.page / 2, ease: EASE_MAIN });
      busy.current = false;
    },
    [go]
  );

  const openProject = useCallback(
    async (slug, fromRect) => {
      if (busy.current) return;
      homeScrollY.current = window.scrollY;
      if (prefersReducedMotion() || !fromRect) {
        await go(`/work/${slug}`);
        await afterRouteChange();
        return;
      }
      busy.current = true;
      setOverlaySlug(slug);
      await frames(2);
      const el = overlayRef.current;
      const to = { x: 0, y: NAV_H, w: window.innerWidth, h: bannerHeight() };
      el.style.opacity = "1";
      el.style.visibility = "visible";
      await animate(
        el,
        {
          x: [fromRect.left, to.x],
          y: [fromRect.top, to.y],
          width: [fromRect.width, to.w],
          height: [fromRect.height, to.h],
        },
        { duration: DUR.page, ease: EASE_MAIN }
      );
      await go(`/work/${slug}`);
      await afterRouteChange();
      await animate(el, { opacity: [1, 0] }, { duration: DUR.micro });
      el.style.visibility = "hidden";
      setOverlaySlug(null);
      busy.current = false;
    },
    [go]
  );

  const closeProject = useCallback(
    async (slug) => {
      if (busy.current) return;
      const savedY = homeScrollY.current;
      const restore = async () => {
        await frames(2);
        if (savedY != null) scrollToY(savedY, { immediate: true });
        else scrollToSection("works", { immediate: true });
        await frames(1);
        ScrollTrigger.refresh();
      };

      if (prefersReducedMotion()) {
        await go("/");
        await restore();
        return;
      }

      busy.current = true;
      const banner = document.querySelector("[data-banner]");
      const b = banner
        ? banner.getBoundingClientRect()
        : { left: 0, top: NAV_H, width: window.innerWidth, height: bannerHeight() };
      setOverlaySlug(slug);
      await frames(2);
      const el = overlayRef.current;
      Object.assign(el.style, {
        opacity: "1",
        visibility: "visible",
        width: `${b.width}px`,
        height: `${b.height}px`,
        transform: `translate(${b.left}px, ${b.top}px)`,
      });
      await go("/");
      await restore();
      const row = document.querySelector(`[data-row="${slug}"]`);
      const r = row
        ? row.getBoundingClientRect()
        : { left: 0, top: window.innerHeight / 2, width: window.innerWidth, height: 80 };
      await animate(
        el,
        {
          x: [b.left, r.left],
          y: [b.top, r.top],
          width: [b.width, r.width],
          height: [b.height, r.height],
        },
        { duration: DUR.page, ease: EASE_MAIN }
      );
      await animate(el, { opacity: [1, 0] }, { duration: DUR.ui });
      el.style.visibility = "hidden";
      setOverlaySlug(null);
      busy.current = false;
    },
    [go]
  );

  const goToSection = useCallback(
    (id) => {
      if (location.pathname === "/") scrollToSection(id);
      else wipeTo("/", { section: id });
    },
    [location.pathname, wipeTo]
  );

  const value = useMemo(
    () => ({ wipeTo, openProject, closeProject, goToSection }),
    [wipeTo, openProject, closeProject, goToSection]
  );

  return (
    <TransitionContext.Provider value={value}>
      {children}

      {/* red route-wipe panel */}
      <div
        ref={panelRef}
        aria-hidden="true"
        className="fixed inset-0 z-[90] bg-red pointer-events-none"
        style={{ transform: "scaleX(0)" }}
      />

      {/* shared-element poster used by open / close project */}
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="fixed left-0 top-0 z-[80] pointer-events-none border-b border-ink"
        style={{ visibility: "hidden", opacity: 0, willChange: "transform, width, height" }}
      >
        {overlaySlug && <PosterFrame id={overlaySlug} className="w-full h-full" />}
      </div>
    </TransitionContext.Provider>
  );
}

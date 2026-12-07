import { useContent, useUI } from "../context/contexts";
import { scrollToY } from "../lib/smooth";
import { RollLink } from "./ui";

export default function Footer() {
  const { toggleGrid } = useUI();
  const { footer, ui } = useContent();
  return (
    <footer className="border-t border-ink">
      <div className="wrap grid12 gap-y-4 py-8 t-meta">
        <p className="col-span-4 md:col-span-6">{footer.copy}</p>
        <div className="col-span-2 md:col-span-3">
          <RollLink as="button" type="button" onClick={toggleGrid} aria-label="toggle grid overlay (G)">
            {ui.gridHint}
          </RollLink>
        </div>
        <div className="col-span-2 md:col-span-3 text-right">
          <RollLink as="button" type="button" onClick={() => scrollToY(0)}>
            {footer.top}
          </RollLink>
        </div>
      </div>
    </footer>
  );
}

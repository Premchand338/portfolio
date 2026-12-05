import { AnimatePresence, motion } from "framer-motion";
import { useUI } from "../context/contexts";
import { DUR } from "../lib/motion";

/** Press G — thin vertical rules on the 12-col grid (4 on mobile). */
export default function GridOverlay() {
  const { gridOn } = useUI();
  return (
    <AnimatePresence>
      {gridOn && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[70] pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: DUR.ui }}
        >
          <div className="wrap h-full grid12">
            {Array.from({ length: 12 }, (_, i) => (
              <div
                key={i}
                className={`h-full border-x border-rule bg-[color-mix(in_srgb,var(--red)_4%,transparent)] ${
                  i >= 4 ? "hidden md:block" : ""
                }`}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

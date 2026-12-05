import { AnimatePresence, motion } from "framer-motion";
import { useUI } from "../context/contexts";
import { DUR, EASE_MAIN } from "../lib/motion";

export default function Toast() {
  const { toast } = useUI();
  return (
    <div role="status" aria-live="polite" className="fixed bottom-6 left-[4vw] z-[85] overflow-hidden pointer-events-none">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            className="t-meta bg-ink text-paper px-4 py-3"
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            exit={{ y: "110%" }}
            transition={{ duration: DUR.ui, ease: EASE_MAIN }}
          >
            {toast.text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

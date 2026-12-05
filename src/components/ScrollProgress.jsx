import { motion, useScroll } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 right-0 bottom-0 h-[4px] bg-yellow origin-left z-[55] pointer-events-none"
      style={{ scaleX: scrollYProgress }}
    />
  );
}

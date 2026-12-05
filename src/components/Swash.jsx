import { motion, useReducedMotion } from "framer-motion";
import { EASE_ENTER } from "../lib/motion";

/**
 * The Vasundhara underline: a yellow stroke, then a violet one just below it,
 * drawn left to right. Decorative only.
 */
/** `play` drives it from outside (hero intro); leave it out to draw when scrolled into view. */
export default function Swash({ className = "", play, delay = 0 }) {
  const reduce = useReducedMotion();
  const draw = (d) => ({
    hidden: { pathLength: reduce ? 1 : 0, opacity: reduce ? 1 : 0 },
    shown: { pathLength: 1, opacity: 1, transition: { duration: reduce ? 0 : 0.9, ease: EASE_ENTER, delay: delay + d } },
  });
  const drive = play === undefined
    ? { whileInView: "shown", viewport: { once: true, margin: "0px 0px -10% 0px" } }
    : { animate: play ? "shown" : "hidden" };
  return (
    <svg viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true" focusable="false" className={`block ${className}`}>
      <motion.path
        d="M6 22 C 90 10, 230 6, 394 14"
        fill="none"
        stroke="var(--yellow)"
        strokeWidth="9"
        strokeLinecap="round"
        variants={draw(0)}
        initial="hidden"
        {...drive}
      />
      <motion.path
        d="M120 34 C 200 26, 300 24, 380 28"
        fill="none"
        stroke="var(--red)"
        strokeWidth="5"
        strokeLinecap="round"
        variants={draw(0.25)}
        initial="hidden"
        {...drive}
      />
    </svg>
  );
}

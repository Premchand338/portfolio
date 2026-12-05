import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/**
 * A full-bleed colour band behind a section (violet, yellow or inverted ink).
 * The band re-maps the colour tokens for everything inside it, so text, rules and chips
 * stay readable. As the section scrolls in, the colour opens as a growing circle from the
 * top corner (the episode's colour wipes), and a quarter circle in the far corner drifts
 * and turns with the scroll.
 */
export default function Band({ tone = "violet", origin = "0% 0%", children }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ["start 0.95", "start 0.4"] });
  const { scrollYProgress: through } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const clipPath = useTransform(enter, (p) => `circle(${reduce ? 150 : Math.round(p * 150)}% at ${origin})`);
  const rotate = useTransform(through, [0, 1], reduce ? [0, 0] : [-25, 65]);
  const y = useTransform(through, [0, 1], reduce ? [0, 0] : [60, -60]);

  return (
    <div ref={ref} className={`band band--${tone}`}>
      <motion.div aria-hidden="true" className="band__bg" style={{ clipPath }}>
        <motion.div className="band__shape" style={{ rotate, y }} />
      </motion.div>
      {children}
    </div>
  );
}

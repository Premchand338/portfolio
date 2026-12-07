import { motion } from "framer-motion";
import { EASE_MAIN } from "../lib/motion";

/**
 * The hero portrait: a round photo inside an ink ring, a text ring that turns forever,
 * and a yellow and a violet dot orbiting the other way. Motion stops for reduced motion (CSS).
 */
export default function PhotoOrbit({
  ready = true,
  src = "/me.webp",
  alt = "Premchand, smiling, in sunglasses",
  ring = "builds · designs · explains · in hinglish · ",
}) {
  return (
    <motion.div
      className="relative mx-auto aspect-square w-full max-w-[340px]"
      initial={{ opacity: 0, scale: 0.85, rotate: -12 }}
      animate={ready ? { opacity: 1, scale: 1, rotate: 0 } : undefined}
      transition={{ duration: 1, ease: EASE_MAIN, delay: 0.3 }}
    >
      {/* text ring, turning */}
      <svg viewBox="0 0 200 200" aria-hidden="true" focusable="false" className="orbit-spin absolute inset-0 w-full h-full">
        <defs>
          <path id="orbit-path" d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" />
        </defs>
        <text className="f-ink" style={{ fontFamily: "var(--font-mono)", fontSize: 9.6, letterSpacing: 2.2, textTransform: "uppercase" }}>
          <textPath href="#orbit-path">{ring + ring}</textPath>
        </text>
      </svg>

      {/* two dots orbiting the other way */}
      <div aria-hidden="true" className="orbit-spin-rev absolute inset-[6%]">
        <span className="absolute left-1/2 -top-2 -ml-2 block w-4 h-4 rounded-full bg-yellow border border-ink" />
        <span className="absolute left-1/2 -bottom-1.5 -ml-1.5 block w-3 h-3 rounded-full bg-red" />
      </div>

      {/* the photo */}
      <div className="absolute inset-[16%] rounded-full border-[3px] border-ink overflow-hidden bg-yellow orbit-bob">
        <img src={src} alt={alt} width="720" height="720" decoding="async" className="w-full h-full object-cover" />
      </div>
    </motion.div>
  );
}

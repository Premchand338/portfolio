import { motion } from "framer-motion";
import { DUR, EASE_ENTER } from "../lib/motion";

/** Text that swaps upward on hover (label slides out the top, duplicate slides in from below). */
export function Roll({ children }) {
  return (
    <>
      <span className="roll__label">{children}</span>
      <span className="roll__label roll__label--dup" aria-hidden="true">
        {children}
      </span>
    </>
  );
}

/** Button / link with the roll label. `as="a"` for links. */
export function RollButton({ as = "button", variant = "primary", className = "", children, ...rest }) {
  const Tag = as;
  return (
    <Tag className={`roll btn btn--${variant} ${className}`} {...rest}>
      <span className="roll relative block">
        <Roll>{children}</Roll>
      </span>
    </Tag>
  );
}

/** Inline link with roll label (nav, footer). */
export function RollLink({ as = "a", className = "", children, ...rest }) {
  const Tag = as;
  return (
    <Tag className={`roll ${className}`} {...rest}>
      <Roll>{children}</Roll>
    </Tag>
  );
}

/** Placeholder for a [CONFIRM] value from the brief. Shown only in local dev; visitors never see it. */
export function Tbc({ what }) {
  if (import.meta.env.PROD) return null;
  return (
    <span className="tbc" title={what ? `to confirm: ${what}` : "to confirm"}>
      [confirm]
    </span>
  );
}

/** Value-or-placeholder helper. */
export function Val({ value, what }) {
  if (value == null) return <Tbc what={what} />;
  return value;
}

/** Fade + rise along the y axis when scrolled into view. */
export function Reveal({ as = "div", delay = 0, y = 24, className = "", children, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: DUR.reveal, ease: EASE_ENTER, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

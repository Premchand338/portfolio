import { marquee } from "../data/content";

export default function Marquee() {
  const copies = [0, 1, 2, 3];
  return (
    <div className="border-y border-ink overflow-hidden py-4 select-none">
      <p className="sr-only">{marquee}</p>
      <div className="marquee__track" aria-hidden="true">
        {copies.map((i) => (
          <span key={i} className="t-meta text-[0.875rem] whitespace-nowrap pr-[0.6em]">
            {marquee}
          </span>
        ))}
      </div>
    </div>
  );
}

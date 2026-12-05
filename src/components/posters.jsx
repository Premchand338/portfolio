// Geometric posters — DESIGN_DIRECTION §3.
// Vocabulary: circle, half/quarter circle, square, rectangle, triangle, line, dot grid.
// Colours come from CSS classes (.f-* fill, .s-* stroke) so both themes work.

const svgProps = {
  xmlns: "http://www.w3.org/2000/svg",
  "aria-hidden": "true",
  focusable: "false",
  preserveAspectRatio: "xMidYMid meet",
};

const range = (n) => Array.from({ length: n }, (_, i) => i);

/* ---------- project posters (400 × 300) ---------- */

/* Coded product mock (no screenshots to show yet): stock in kg across the three units,
   plus threading sent out as job work. Numbers are illustrative. */
const MONO = { fontFamily: "var(--font-mono)" };
const DISPLAY = { fontFamily: "var(--font-display)" };

function MkPlastics() {
  const units = [
    ["moulding", 1240, "f-ink"],
    ["pearl", 860, "f-red"],
    ["metalizing", 420, "f-ink"],
  ];
  const max = 1400;
  return (
    <>
      <rect x="20" y="20" width="360" height="260" rx="10" className="f-paper s-ink" />
      <text x="40" y="52" className="f-ink" style={MONO} fontSize="10" letterSpacing="1.5">STOCK BY UNIT · KG</text>
      <text x="360" y="52" textAnchor="end" className="f-red" style={MONO} fontSize="10">today</text>
      {units.map(([name, kg, fill], i) => {
        const y = 80 + i * 52;
        const w = (kg / max) * 220;
        return (
          <g key={name}>
            <text x="40" y={y + 14} className="f-ink" style={MONO} fontSize="11">{name}</text>
            <rect x="130" y={y} width="220" height="20" className="f-none s-ink" />
            <rect x="130" y={y} width={w} height="20" className={fill} />
            <text x={130 + w - 6} y={y + 14} textAnchor="end" className="f-paper" style={MONO} fontSize="11">{kg}</text>
          </g>
        );
      })}
      <rect x="40" y="236" width="214" height="28" className="f-yellow" />
      <text x="52" y="255" fill="#111111" style={DISPLAY} fontSize="15">JOB WORK OUT · THREADING 120 KG</text>
    </>
  );
}

function BhiwandiFix() {
  const ys = [50, 116, 184, 250];
  return (
    <>
      {ys.map((y, i) => (
        <line key={`l${y}`} x1="128" y1="150" x2="276" y2={y} className={i === 2 ? "s-red" : "s-ink"} />
      ))}
      <circle cx="104" cy="150" r="40" className="f-ink" />
      {ys.map((y, i) => (
        <rect
          key={y}
          x="276"
          y={y - 22}
          width="44"
          height="44"
          className={i === 2 ? "f-red" : "f-paper s-ink"}
        />
      ))}
    </>
  );
}

function MayurFileFinder() {
  const w = 48;
  const h = 72;
  const gx = 16;
  const gy = 14;
  const x0 = (400 - (5 * w + 4 * gx)) / 2;
  const y0 = (300 - (3 * h + 2 * gy)) / 2;
  const open = { c: 3, r: 1 };
  return (
    <>
      {range(3).map((r) =>
        range(5).map((c) => {
          const x = x0 + c * (w + gx);
          const y = y0 + r * (h + gy);
          const isOpen = c === open.c && r === open.r;
          return (
            <g key={`${r}-${c}`}>
              {isOpen && (
                <>
                  <rect x={x} y={y} width={w} height={h} className="f-ink" />
                  <rect x={x + 10} y={y + 22} width="28" height="28" className="f-red" />
                </>
              )}
              <g transform={isOpen ? `translate(${w * 0.62} 0)` : undefined}>
                <rect x={x} y={y} width={w} height={h} className="f-paper s-ink" />
                <circle cx={x + w - 9} cy={y + h / 2} r="3" className="f-ink" />
              </g>
            </g>
          );
        })
      )}
    </>
  );
}

const half = (cx, cy, r) => `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy} Z`;

function SauceStudio() {
  return (
    <>
      <path d={half(200, 112, 82)} className="f-yellow" />
      <path d={half(200, 192, 82)} className="f-red" />
      <path d={half(200, 272, 82)} className="f-ink" />
    </>
  );
}

/* Coded product mock: the stall's phone menu — three languages, whatsapp order, review button. */
function GulabPaniPuri() {
  const items = [["pani puri", "30"], ["dahi puri", "50"], ["sev puri", "40"]];
  const langs = ["EN", "\u0939\u093F\u0902", "\u092E\u0930\u093E"];
  return (
    <>
      <circle cx="320" cy="70" r="46" className="f-yellow" />
      <path d={half(80, 300, 70)} className="f-red" />
      <rect x="130" y="14" width="140" height="272" rx="18" className="f-paper s-ink" />
      <rect x="182" y="22" width="36" height="6" rx="3" className="f-ink" />
      <text x="144" y="56" className="f-ink" style={DISPLAY} fontSize="17">GULAB PANI PURI</text>
      {langs.map((l, i) => (
        <g key={l}>
          <rect x={144 + i * 40} y="66" width="34" height="18" rx="9" className={i === 0 ? "f-ink" : "f-none s-ink"} />
          <text x={161 + i * 40} y="79" textAnchor="middle" className={i === 0 ? "f-paper" : "f-ink"} style={MONO} fontSize="9">{l}</text>
        </g>
      ))}
      {items.map(([n, p], i) => (
        <g key={n}>
          <text x="144" y={114 + i * 30} className="f-ink" style={MONO} fontSize="11">{n}</text>
          <text x="256" y={114 + i * 30} textAnchor="end" className="f-ink" style={MONO} fontSize="11">{"\u20B9"}{p}</text>
          <line x1="144" y1={122 + i * 30} x2="256" y2={122 + i * 30} className="s-ink" opacity="0.25" />
        </g>
      ))}
      <rect x="144" y="210" width="112" height="28" rx="14" className="f-yellow" />
      <text x="200" y="228" textAnchor="middle" fill="#111111" style={MONO} fontSize="10">order on whatsapp</text>
      <rect x="144" y="246" width="112" height="24" rx="12" className="f-none s-ink" />
      <text x="200" y="262" textAnchor="middle" className="f-ink" style={MONO} fontSize="7.5">{"\u2605"} review us on google</text>
    </>
  );
}

function ArthAI() {
  const heights = [44, 78, 112, 150, 192, 236];
  return (
    <>
      <line x1="30" y1="272" x2="370" y2="272" className="s-ink" />
      {heights.map((h, i) => (
        <rect key={h} x={46 + i * 54} y={272 - h} width="36" height={h} className="f-ink" />
      ))}
      <rect x="-10" y="-4" width="420" height="8" className="f-red" transform="translate(200 150) rotate(-33)" />
    </>
  );
}

function FundamentalsLab() {
  const tri = "0,-46 40,23 -40,23";
  return (
    <>
      <line x1="122" y1="150" x2="160" y2="150" className="s-ink" />
      <line x1="244" y1="150" x2="282" y2="150" className="s-ink" />
      <rect x="40" y="110" width="80" height="80" className="f-ink" />
      <g transform="translate(202 150) rotate(15)">
        <circle r="42" className="f-red" />
        <line x1="0" y1="0" x2="42" y2="0" className="s-paper" />
      </g>
      <polygon points={tri} className="f-yellow" transform="translate(326 154) rotate(30)" />
    </>
  );
}

function PmKisan() {
  return (
    <>
      <rect x="34" y="138" width="140" height="12" className="f-ink" />
      <rect x="226" y="178" width="140" height="12" className="f-ink" />
      <line x1="174" y1="144" x2="226" y2="184" className="s-red" />
      <circle cx="174" cy="144" r="8" className="f-red" />
      <circle cx="226" cy="184" r="8" className="f-red" />
      <polygon points="174,100 186,118 162,118" className="f-ink" />
      <rect x="236" y="214" width="20" height="20" className="f-ink" />
    </>
  );
}

function Roshni() {
  const rays = range(24);
  const dots = range(12);
  return (
    <>
      {rays.map((i) => {
        const a = (i / 24) * Math.PI * 2;
        const inner = i % 2 ? 54 : 48;
        const outer = i % 2 ? 108 : 126;
        return (
          <line
            key={i}
            x1={200 + Math.cos(a) * inner}
            y1={150 + Math.sin(a) * inner}
            x2={200 + Math.cos(a) * outer}
            y2={150 + Math.sin(a) * outer}
            className="s-ink"
          />
        );
      })}
      {dots.map((i) => {
        const a = (i / 12) * Math.PI * 2 + Math.PI / 24;
        const r = i % 2 ? 138 : 120;
        return <circle key={i} cx={200 + Math.cos(a) * r} cy={150 + Math.sin(a) * r} r="6" className="f-yellow" />;
      })}
      <circle cx="200" cy="150" r="34" className="f-red" />
    </>
  );
}

/** Tiles on a grid, one picked out; the rock in the corner; a question line for the assistant. */
function BlackRock() {
  return (
    <>
      <path d="M0 300 L0 170 A130 130 0 0 1 130 300 Z" className="f-ink" />
      {range(4).map((r) =>
        range(5).map((c) => (
          <rect
            key={`${r}-${c}`}
            x={150 + c * 44}
            y={40 + r * 44}
            width="38"
            height="38"
            className={r === 1 && c === 3 ? "f-red" : r === 2 && c === 1 ? "f-yellow" : "f-none s-ink"}
          />
        ))
      )}
      <line x1="40" y1="60" x2="120" y2="60" className="s-ink" />
      <line x1="40" y1="76" x2="100" y2="76" className="s-ink" />
      <circle cx="28" cy="68" r="6" className="f-red" />
    </>
  );
}

/** A joint, its arc of movement, and the point where it should stop. */
function ReMove() {
  return (
    <>
      <path d="M90 230 A130 130 0 0 1 350 230" className="f-none s-ink" />
      <path d="M130 230 A90 90 0 0 1 310 230" className="f-none s-ink" strokeDasharray="4 8" />
      <line x1="220" y1="230" x2="130" y2="150" className="s-ink" strokeWidth="10" strokeLinecap="square" />
      <line x1="220" y1="230" x2="330" y2="230" className="s-ink" strokeWidth="10" strokeLinecap="square" />
      <circle cx="220" cy="230" r="22" className="f-red" />
      <circle cx="130" cy="150" r="12" className="f-ink" />
      <circle cx="306" cy="116" r="9" className="f-yellow" />
      <line x1="40" y1="270" x2="380" y2="270" className="s-ink" />
    </>
  );
}

const projectPosters = {
  "black-rock-os": BlackRock,
  "re-move": ReMove,
  "mk-plastics": MkPlastics,
  bhiwandifix: BhiwandiFix,
  "mayur-file-finder": MayurFileFinder,
  "the-sauce-studio": SauceStudio,
  "gulab-pani-puri": GulabPaniPuri,
  arthai: ArthAI,
  "fundamentals-lab": FundamentalsLab,
  "pm-kisan-clarity-hub": PmKisan,
  "roshni-pre-book": Roshni,
};

export function Poster({ id, className = "" }) {
  const Art = projectPosters[id];
  if (!Art) return null;
  return (
    <svg viewBox="0 0 400 300" className={className} {...svgProps}>
      <Art />
    </svg>
  );
}

/* ---------- content posters (300 × 375) — ink + red + yellow only ---------- */

function Reels() {
  // play triangle made of three smaller triangles
  const A = [78, 70];
  const B = [78, 306];
  const C = [252, 188];
  const m = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const AB = m(A, B);
  const BC = m(B, C);
  const CA = m(C, A);
  const pts = (...ps) => ps.map((p) => p.join(",")).join(" ");
  return (
    <>
      <polygon points={pts(A, AB, CA)} className="f-ink" />
      <polygon points={pts(AB, B, BC)} className="f-ink" />
      <polygon points={pts(CA, BC, C)} className="f-red" />
    </>
  );
}

function Ashtavakra() {
  return (
    <>
      <line x1="20" y1="250" x2="280" y2="250" className="s-ink" />
      <path d={half(150, 250, 110)} className="f-ink" />
      <circle cx="150" cy="150" r="58" className="f-none s-red" />
      <circle cx="150" cy="150" r="10" className="f-yellow" />
    </>
  );
}

function UxObs() {
  return (
    <>
      {range(3).map((r) =>
        range(3).map((c) =>
          r === 1 && c === 2 ? null : (
            <rect key={`${r}-${c}`} x={48 + c * 72} y={84 + r * 72} width="60" height="60" className="f-none s-ink" />
          )
        )
      )}
      <rect x="192" y="156" width="60" height="60" className="f-red" transform="rotate(15 222 186) translate(14 10)" />
      <rect x="48" y="84" width="60" height="60" className="f-yellow" />
    </>
  );
}

function Atlas() {
  const nodes = [
    [56, 90],
    [56, 188],
    [56, 286],
  ];
  return (
    <>
      {nodes.map(([x, y], i) => (
        <line key={`l${y}`} x1={x} y1={y} x2="190" y2="188" className={i === 1 ? "s-red" : "s-ink"} />
      ))}
      <rect x="40" y="172" width="32" height="32" className="f-yellow" />
      <circle cx="56" cy="90" r="14" className="f-ink" />
      <circle cx="56" cy="286" r="14" className="f-ink" />
      {range(5).map((i) => (
        <rect key={i} x="190" y={104 + i * 36} width="78" height="28" className={i === 2 ? "f-red" : "f-ink"} />
      ))}
    </>
  );
}

function Pangat() {
  return (
    <>
      <line x1="20" y1="228" x2="280" y2="228" className="s-ink" />
      {range(5).map((i) => (
        <circle key={i} cx={46 + i * 52} cy="200" r="22" className={i === 2 ? "f-red" : "f-ink"} />
      ))}
      {range(5).map((i) => (
        <circle key={`d${i}`} cx={46 + i * 52} cy="200" r="7" className="f-yellow" />
      ))}
      <path d={half(150, 140, 60)} className="f-ink" />
    </>
  );
}

const contentPosters = { basics: Reels, ashtavakra: Ashtavakra, ux: UxObs, atlas: Atlas, pangat: Pangat };

export function ContentPoster({ id, className = "" }) {
  const Art = contentPosters[id];
  if (!Art) return null;
  return (
    <svg viewBox="0 0 300 375" className={className} {...svgProps}>
      <Art />
    </svg>
  );
}

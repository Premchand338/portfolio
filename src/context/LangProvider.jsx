import { useEffect, useMemo, useState } from "react";
import * as EN from "../data/content";
import * as HI from "../data/content.hi";
import { LangContext } from "./contexts";

/** English values, overlaid with the Hindi ones where they exist (arrays item by item). */
function overlay(en, hi) {
  if (hi === undefined || hi === null) return en;
  if (Array.isArray(en)) return en.map((item, i) => overlay(item, Array.isArray(hi) ? hi[i] : undefined));
  if (en && typeof en === "object") {
    const out = { ...en };
    for (const k of Object.keys(hi)) out[k] = overlay(en[k], hi[k]);
    return out;
  }
  return hi;
}

const HINDI = Object.fromEntries(Object.keys(EN).map((k) => [k, overlay(EN[k], HI[k])]));

/**
 * The site language: "en" or "hi". Saved in the browser, written to <html lang> and
 * data-lang so the CSS can switch Hindi to bold Poppins. The CV page stays in English.
 */
export default function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("pc-lang") === "hi" ? "hi" : "en";
    } catch {
      return "en";
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("pc-lang", lang);
    } catch {
      /* private mode: the choice just isn't remembered */
    }
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
  }, [lang]);

  const value = useMemo(
    () => ({ lang, setLang, toggleLang: () => setLang((l) => (l === "hi" ? "en" : "hi")), content: lang === "hi" ? HINDI : EN }),
    [lang]
  );
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

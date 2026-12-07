import { useEffect } from "react";
import { RollButton, Reveal } from "../components/ui";
import { useContent, useTransitionNav } from "../context/contexts";

export default function NotFound() {
  const { wipeTo } = useTransitionNav();
  const { ui } = useContent();
  const t = ui.notFound;

  useEffect(() => {
    document.title = "PAGE NOT FOUND — Premchand";
  }, []);

  return (
    <section className="wrap min-h-[100svh] pt-[var(--nav-h)] flex flex-col justify-center gap-10 pb-16">
      <Reveal as="p" className="t-meta">
        404
      </Reveal>
      <Reveal>
        <h1 className="t-display">
          {t.title[0]}
          <br />
          {t.title[1]}
          <span className="red-stop">.</span>
        </h1>
      </Reveal>
      <Reveal as="p" className="t-body text-[1.25rem] md:text-[1.5rem]" delay={0.1}>
        {t.line}
      </Reveal>
      <div>
        <RollButton type="button" onClick={() => wipeTo("/")}>
          {t.button}
        </RollButton>
      </div>
    </section>
  );
}

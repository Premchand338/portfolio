import SectionHead from "../components/SectionHead";
import Swash from "../components/Swash";
import { Reveal, Tbc } from "../components/ui";
import { useUI } from "../context/contexts";
import { contact, ui } from "../data/content";

const bigLink =
  "group flex items-baseline justify-between gap-4 py-4 md:py-5 border-b border-ink font-bold tracking-[-0.03em] leading-none text-[clamp(2rem,5vw,4.5rem)]";

export default function Contact() {
  const { showToast } = useUI();

  const copyEmail = async (e) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(contact.email);
      showToast(ui.copied);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  return (
    <section id="contact" className="section wrap" aria-labelledby="contact-title">
      <SectionHead num="06" title={<span id="contact-title">CONTACT</span>} />

      <Reveal>
        <p className="t-display">
          {contact.headline}
          <span className="red-stop">.</span>
        </p>
        <Swash delay={0.3} className="w-[min(70vw,720px)] h-[0.5em] text-[clamp(4rem,12vw,12rem)]" />
      </Reveal>
      <Reveal as="p" className="t-body mt-10 text-[1.25rem] md:text-[1.5rem] leading-snug" delay={0.1}>
        {contact.body}
      </Reveal>

      <ul className="mt-16 md:mt-26 border-t border-ink">
        <li>
          <a href={`mailto:${contact.email}`} onClick={copyEmail} className={bigLink}>
            <span className="underline decoration-2 underline-offset-[0.15em] group-hover:decoration-red">email ↗</span>
            <span className="t-meta text-right">{contact.email}</span>
          </a>
        </li>
        {contact.links.map((l) => (
          <li key={l.label}>
            {l.href ? (
              <a href={l.href} target="_blank" rel="noopener" className={bigLink}>
                <span className="underline decoration-2 underline-offset-[0.15em] group-hover:decoration-red">
                  {l.label}
                </span>
              </a>
            ) : (
              <div className={bigLink}>
                <span>{l.label}</span>
                <Tbc what={`${l.label.replace(" ↗", "")} link`} />
              </div>
            )}
          </li>
        ))}
      </ul>

      <p className="mt-10 t-meta inline-flex items-center gap-2">
        <span className="block w-2 h-2 rounded-full bg-red" aria-hidden="true" />
        {contact.closing}
      </p>
    </section>
  );
}

import { useEffect } from "react";
import { ScrollTrigger } from "../lib/motion";
import { scrollToSection } from "../lib/smooth";
import { site } from "../data/content";
import Hero from "../sections/Hero";
import Marquee from "../components/Marquee";
import About from "../sections/About";
import Works from "../sections/Works";
import Experience from "../sections/Experience";
import Content from "../sections/Content";
import Contact from "../sections/Contact";
import Band from "../components/Band";

export default function Home() {

  useEffect(() => {
    document.title = site.seoTitle;
    // direct visit to /#works etc.
    const id = window.location.hash.replace("#", "");
    if (id) requestAnimationFrame(() => scrollToSection(id, { immediate: true }));
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
  }, []);

  return (
    <>
      <Hero />
      <Marquee />
      <Band tone="violet">
        <About />
      </Band>
      <Works />
      <Band tone="yellow" origin="100% 0%">
        <Experience />
      </Band>
      <Band tone="invert">
        <Content />
      </Band>
      <Band tone="violet" origin="100% 0%">
        <Contact />
      </Band>
    </>
  );
}

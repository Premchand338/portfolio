import { useEffect, useRef, useState } from "react";

/**
 * A 10-second clip shown in a device: a phone for vertical reels, a screen for 16:9.
 * Plays muted and loops while it is on screen, pauses when it leaves; tap the button for sound.
 * With reduced motion it does not autoplay: the play button starts it.
 */
export default function ClipFrame({ src, poster, shape = "phone", title, soundOn = "sound on", soundOff = "sound off", play = "play" }) {
  const ref = useRef(null);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !reduce) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.5 }
    );
    io.observe(v);
    const sync = () => setPaused(v.paused);
    v.addEventListener("play", sync);
    v.addEventListener("pause", sync);
    return () => {
      io.disconnect();
      v.removeEventListener("play", sync);
      v.removeEventListener("pause", sync);
    };
  }, []);

  const toggleSound = () => {
    const v = ref.current;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (v.paused) v.play().catch(() => {});
  };

  const phone = shape === "phone";
  return (
    <div className={`relative ${phone ? "h-[86%] aspect-[9/16] rounded-[22px] border-[5px]" : "w-[92%] aspect-video rounded-[10px] border-[4px]"} border-ink bg-ink overflow-hidden shadow-[0_18px_40px_-16px_rgb(0_0_0/0.45)]`}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={title}
        className="w-full h-full object-cover"
      />
      {phone && <span aria-hidden="true" className="absolute top-1.5 left-1/2 -translate-x-1/2 w-10 h-1.5 rounded-full bg-ink" />}
      <div className="absolute bottom-2 inset-x-2 flex justify-between gap-2">
        {paused && (
          <button type="button" onClick={() => ref.current.play().catch(() => {})} className="t-meta bg-yellow text-[#111] px-2.5 py-1 rounded-full">
            ▶ {play}
          </button>
        )}
        <button type="button" onClick={toggleSound} aria-pressed={!muted} className="ml-auto t-meta bg-[#111]/80 text-[#f4f2ec] px-2.5 py-1 rounded-full">
          {muted ? soundOn : soundOff}
        </button>
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import { LuPause, LuPlay } from "react-icons/lu";

// The clip opens on ~1s of black; start after it so the poster doesn't flash to black.
const START_AT = 1;

/**
 * Background video for the hero. Plays only when the user hasn't asked for
 * reduced motion (they see the poster instead), pauses while scrolled out of
 * view, and has a visible pause/play control (WCAG 2.2.2 Pause, Stop, Hide).
 */
export default function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  // Set when the visitor pauses, so scrolling back into view doesn't restart it.
  const userPaused = useRef(false);

  useEffect(() => {
    const el = video.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    el.currentTime = START_AT;
    const play = () => el.play().catch(() => setPlaying(false));
    play();

    const observer = new IntersectionObserver(([entry]) => {
      if (userPaused.current) return;
      if (entry.isIntersecting) play();
      else el.pause();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const el = video.current;
    if (!el) return;
    if (el.paused) {
      userPaused.current = false;
      el.play().catch(() => setPlaying(false));
    } else {
      userPaused.current = true;
      el.pause();
    }
  };

  return (
    <>
      <video
        ref={video}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        poster="/hero-poster.jpg"
        preload="metadata"
        playsInline
        loop
        muted
        aria-hidden
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src="/video.mp4" type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Oprește videoclipul" : "Pornește videoclipul"}
        className="absolute bottom-5 right-4 z-10 flex h-11 w-11 items-center justify-center border-2 border-white bg-black text-white transition-colors duration-200 hover:bg-white hover:text-ink sm:right-6 lg:right-8"
      >
        {playing ? <LuPause size={18} aria-hidden /> : <LuPlay size={18} aria-hidden />}
      </button>
    </>
  );
}

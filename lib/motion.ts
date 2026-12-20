import { useEffect, useLayoutEffect } from "react";
import gsap from "gsap";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Hero intro motion, driven by data attributes:
 *   data-hero-line  – hero heading lines, slide up from a mask on load
 *   data-hero-item  – other hero content, fades in after the heading
 *
 * Elements start hidden via CSS only when <html> has the `motion` class,
 * which _document sets before paint if the user hasn't asked for reduced motion.
 */
export function useMotion(routeKey: string) {
  useIsoLayoutEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("motion")) return;
    // Hands control to GSAP and switches off the CSS fallback reveal in globals.css.
    root.classList.add("motion-ready");

    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: "power4.out" } });
      intro
        .fromTo(
          "[data-hero-line]",
          // y: 0 clears the px offset GSAP parses from the CSS pre-hide transform.
          { y: 0, yPercent: 125 },
          { y: 0, yPercent: 0, duration: 1.1, stagger: 0.12 }
        )
        .fromTo(
          "[data-hero-item]",
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.1 },
          "-=0.7"
        );
    });

    return () => ctx.revert();
  }, [routeKey]);
}

import { useEffect, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Page-wide GSAP motion, driven by data attributes:
 *   data-hero-line  – hero heading lines, slide up from a mask on load
 *   data-hero-item  – other hero content, fades in after the heading
 *   data-parallax   – drifts and zooms slightly as the page scrolls past it
 *   data-reveal     – fades up when scrolled into view (siblings stagger)
 *
 * Elements start hidden via CSS only when <html> has the `motion` class,
 * which _document sets before paint if the user hasn't asked for reduced motion.
 */
export function useMotion(routeKey: string) {
  useIsoLayoutEffect(() => {
    if (!document.documentElement.classList.contains("motion")) return;

    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: "power4.out" } });
      intro
        .fromTo(
          "[data-hero-line]",
          // y: 0 clears the px offset GSAP parses from the CSS pre-hide transform.
          { y: 0, yPercent: 110 },
          { y: 0, yPercent: 0, duration: 1.1, stagger: 0.12 }
        )
        .fromTo(
          "[data-hero-item]",
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.1 },
          "-=0.7"
        );

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: 0, scale: 1.05 },
          {
            yPercent: 15,
            scale: 1.15,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      gsap.set("[data-reveal]", { autoAlpha: 0, y: 40 });
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.12,
            overwrite: true,
          }),
      });
    });

    // Images and fonts can shift layout after mount; re-measure trigger points.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, [routeKey]);
}

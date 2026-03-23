"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type LenisProviderProps = {
  children: React.ReactNode;
};

export default function LenisProvider({ children }: LenisProviderProps) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      lerp: 0.08,
      wheelMultiplier: 0.95,
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Keep GSAP ScrollTrigger in sync with Lenis virtual scrolling.
    lenis.on("scroll", () => {
      ScrollTrigger.update();
    });

    const ctx = gsap.context(() => {
      const media = gsap.utils.toArray<HTMLElement>(
        ".parallax-media:not(.no-global-parallax)"
      );

      media.forEach((el) => {
        const strength = Number(el.dataset.parallax || "10");
        const triggerEl = el.closest("section") || el;

        gsap.fromTo(
          el,
          { yPercent: -strength, willChange: "transform" },
          {
            yPercent: strength,
            ease: "none",
            scrollTrigger: {
              trigger: triggerEl,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          }
        );
      });
    });

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}


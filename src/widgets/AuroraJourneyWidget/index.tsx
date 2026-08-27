"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const mainImageUrl = "/images/aurora-hero.jpg";

export function AuroraJourneyWidget() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.set(".aurora-image", { yPercent: 45, opacity: 0.9 });
      gsap.set(".aurora-text-first", { opacity: 0, y: 24 });
      gsap.set(".aurora-text-second", { opacity: 0, y: 24 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=220%",
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
        },
      });

      // Phase 1: image rises from bottom while section is pinned
      tl.to(".aurora-image", {
        yPercent: 0,
        opacity: 1,
        ease: "power2.out",
        duration: 1.3,
      });

      // Phase 2: reveal "A JOURNEY"
      tl.to(
        ".aurora-text-first",
        {
          opacity: 1,
          y: 0,
          ease: "power2.out",
          duration: 0.45,
        },
        ">-0.1"
      );

      // Phase 3: reveal "THROUGH TIME"
      tl.to(
        ".aurora-text-second",
        {
          opacity: 1,
          y: 0,
          ease: "power2.out",
          duration: 0.45,
        },
        ">+0.15"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden px-3 py-[100px] md:px-8"
    >
      <div className="container relative">
        {/* Top cursive tagline */}
        <div className="mx-auto flex w-full justify-center">
          <p className="font-secondary text-center text-[40px] leading-none text-white/90 md:text-[64px]">
            Fashion Fades, Style is Eternal
          </p>
        </div>

        {/* Main image block */}
        <div className="relative mx-auto mt-6 h-[560px] w-[360px] md:mt-10 md:h-[740px] md:w-[500px]">
          {/* Vertical headings reveal in sequence */}
          <div className="aurora-text-first pointer-events-none absolute -left-5 top-0 z-20 md:top-[270px]">
            <p className="w-[280px] -rotate-90 origin-left text-center font-secondary text-[28px] font-light tracking-[0.32em] text-white/80 md:w-[300px] md:text-[38px]">
              A JOURNEY
            </p>
          </div>
          <div className="aurora-text-second pointer-events-none absolute right-4 top-[110px] z-20 md:top-[140px]">
            <p className="w-[280px] -rotate-90 origin-right text-center font-secondary text-[25px] font-light tracking-[0.32em] text-white/80 md:w-[400px] md:text-[35px]">
              THROUGH TIME
            </p>
          </div>
          <div
            className="aurora-image no-global-parallax absolute inset-0 overflow-hidden bg-cover bg-center bg-linear-to-br from-red-900 via-red-700 to-neutral-950"
            style={
              mainImageUrl
                ? { backgroundImage: `url("${encodeURI(mainImageUrl)}")` }
                : undefined
            }
          >
            {/* Fallback "photo" tint */}
            {!mainImageUrl && (
              <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.05),rgba(0,0,0,0.65))]" />
            )}
            <div className="absolute inset-0 bg-black/25" />

            {/* Small caption inside image overlay */}
            <div className="absolute left-8 bottom-20 w-[290px] text-[10px] leading-normal text-white/45">
              Temporarily used to fill a space where actual content will
              eventually appear. It serves as a visual placeholder to help
              designers and developers visualize the layout of a website.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AuroraJourneyWidget;


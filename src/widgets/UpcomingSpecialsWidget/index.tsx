"use client"
import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Slot = {
  imageUrl?: string;
  className: string;
};

export function UpcomingSpecialsWidget() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(".upcoming-slot", {
        y: 50,
        opacity: 0,
        scale: 0.96,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.08,
      })
        .from(
          ".upcoming-specials",
          {
            y: 16,
            opacity: 0,
            duration: 0.45,
            ease: "power2.out",
          },
          "-=0.2"
        )
        .from(
          ".upcoming-title-line",
          {
            y: 18,
            opacity: 0,
            duration: 0.45,
            ease: "power2.out",
          },
          "-=0.25"
        )
        .from(
          ".upcoming-hero-title",
          {
            y: 24,
            opacity: 0,
            duration: 0.6,
            ease: "power2.out",
          },
          "-=0.2"
        )
        .from(
          ".upcoming-copy",
          {
            y: 14,
            opacity: 0,
            duration: 0.45,
            ease: "power2.out",
          },
          "-=0.2"
        )
        .from(
          ".upcoming-cta",
          {
            y: 10,
            opacity: 0,
            duration: 0.4,
            ease: "power2.out",
          },
          "-=0.15"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const slots: Slot[] = [
    {
      // Top-left portrait
      imageUrl: "/images/upcoming-1.jpg",
      className:
        "left-[14px] top-[84px] z-10 h-[150px] w-[190px] md:left-[24px] md:top-[48px] md:h-[240px] md:w-[300px]",
    },
    {
      // Left-middle image
      imageUrl: "/images/upcoming-2.jpg",
      className:
        "left-[40px] top-[270px] z-20 h-[145px] w-[220px] md:left-[88px] md:top-[320px] md:h-[180px] md:w-[280px]",
    },
    {
      // Bottom-left wide image
      imageUrl: "/images/upcoming-3.jpg",
      className:
        "left-[0px] bottom-[0px] z-5 h-[120px] w-[290px] md:left-[24px] md:h-[120px] md:w-[500px]",
    },
    {
      // Right top image
      imageUrl: "/images/upcoming-4.jpg",
      className:
        "right-[22px] top-[150px] z-10 h-[105px] w-[180px] md:right-[70px] md:top-[65px] md:h-[150px] md:w-[260px]",
    },
    {
      // Right big image
      imageUrl: "/images/upcoming-5.jpg",
      className:
        "right-[0px] top-[370px] z-30 h-[210px] w-[260px] md:right-[18px] md:top-[400px] md:h-[230px] md:w-[360px]",
    },
    {
      // Extra right detail
      imageUrl: "/images/upcoming-6.jpg",
      className:
        "right-[0px] top-[600px] z-20 h-[70px] w-[130px] md:right-[0px] md:top-[260px] md:h-[110px] md:w-[190px]",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden px-3 py-10 md:px-8 md:py-16"
    >
      <div className="container relative">
        {/* Top labels */}
        <div className="mb-14 flex items-center justify-between border-b border-white/20 pb-4">
          <p className="text-3xl font-semibold uppercase tracking-[0.08em] text-white/90">
            XVIII
          </p>
          <p className="text-lg font-medium uppercase tracking-[0.08em] text-white/90">
            UPCOMING
          </p>
        </div>

        <div className="relative h-[660px] md:h-[670px]">
          {/* Collage slots */}
          <div className="absolute inset-0">
            {slots.map((slot, idx) => (
              <div
                key={idx}
                className={`upcoming-slot absolute overflow-hidden border border-white/10 bg-[#0a0a0a] ${slot.className}`}
                aria-hidden
              >
                <div
                  className="parallax-media absolute inset-0 bg-cover bg-center grayscale"
                  style={
                    slot.imageUrl
                      ? {
                          backgroundImage: `url("${encodeURI(
                            slot.imageUrl
                          )}")`,
                        }
                      : {
                          backgroundImage:
                            "linear-gradient(135deg, rgba(255,255,255,0.12), rgba(255,255,255,0) 55%)",
                        }
                  }
                />
                <div className="absolute inset-0 bg-black/35" />
              </div>
            ))}
          </div>

          {/* Center text */}
          <div className="absolute left-1/2 top-[200px] z-50 w-full max-w-[600px] -translate-x-1/2 px-4 text-center md:top-[180px]">
            <p className="text-[11px] tracking-[0.26em] text-white/65 uppercase">
              <span className="upcoming-specials">SPECIALS</span>
            </p>

            <p className="upcoming-title-line mt-3 text-[14px] tracking-[0.18em] text-white/80 uppercase md:text-[16px]">
              NEW YORK FASHION — WEEK
            </p>

            <h2 className="upcoming-hero-title font-secondary mt-4 text-[54px] leading-[0.9] text-white md:text-[88px]">
              w/ Ralph Lauren
            </h2>

            <div className="mx-auto mt-6 h-px w-[160px] bg-white/40" />

            <p className="upcoming-copy mx-auto mt-5 max-w-[360px] text-[11px] leading-[1.55] text-white/55 md:max-w-[430px] md:text-[12px]">
              Placeholder text helps maintain the structure and appearance of the
              layout while the content is being developed. Here&apos;s an
              example line that is being used to demonstrate the visual flow.
            </p>

            <Link
              href="/lookbook"
              className="upcoming-cta mt-6 inline-block text-[11px] tracking-[0.22em] text-white/70 underline underline-offset-4 transition hover:text-white"
            >
              LEARN MORE
            </Link>
          </div>
        </div>

        <style jsx>{`
          /* No marquee: collage stays static */
        `}</style>
      </div>
    </section>
  );
}

export default UpcomingSpecialsWidget;


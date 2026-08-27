"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function AboutUsWidget() {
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

      tl.from(".about-head", { opacity: 0, y: 14, duration: 0.45, ease: "power2.out" })
        .from(
          ".about-left",
          { opacity: 0, y: 24, duration: 0.55, ease: "power3.out" },
          "-=0.2"
        )
        .from(
          ".about-right",
          { opacity: 0, y: 24, duration: 0.55, ease: "power3.out" },
          "-=0.35"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden  px-3 py-10 md:px-8 md:py-16"
    >
      <div className="container">
        {/* Top row */}
        <div className="about-head mb-14 flex items-center justify-between border-b border-white/20 pb-4">
          <p className="text-3xl font-semibold uppercase tracking-[0.08em] text-white/90">
            XVIII
          </p>
          <p className="text-lg font-medium uppercase tracking-[0.08em] text-white/90">
            ABOUT US
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-0">
          {/* Left */}
          <div className="about-left relative py-10 lg:py-0">
            <div className="relative flex h-full min-h-[520px] flex-col items-center justify-center text-center">
              {/* CRAFTED IN */}
              <p className="mb-4 text-[12px] tracking-[0.34em] text-white/70 uppercase">
                CRAFTED IN
              </p>

              <h2 className="font-secondary text-[64px] leading-[0.95] text-white md:text-[92px]">
                Paris, France
              </h2>

              <p className="mt-6 max-w-[420px] text-[12px] leading-[1.6] text-white/60">
                A placeholder text is a block of nonsensical or meaningless text
                that is temporarily used to fill a space where actual content
                will eventually appear. It serves as a visual placeholder to help
                designers and developers visualize the layout of a website.
              </p>

              {/* Learn more card */}
              <div className="mt-10 w-full max-w-[440px]">
                <div className="overflow-hidden border border-white/10 bg-white/5">
                  <div
                    className="parallax-media relative h-[200px] bg-cover bg-center grayscale"
                    style={{ backgroundImage: "url('/images/about-atelier.jpg')" }}
                  >
                    <div className="absolute inset-0 bg-black/40" />
                    <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0)_10%,rgba(0,0,0,0.7)_90%)]" />
                  </div>
                </div>

                <div className="mt-4 text-center">
                  <Link
                    href="/about"
                    className="inline-block text-[11px] tracking-[0.24em] text-white/70 uppercase underline underline-offset-4 transition hover:text-white"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="about-right relative">
            <div className="relative h-[520px] overflow-hidden lg:h-[620px]">
              {/* Big “photo” area */}
              <div
                className="parallax-media absolute inset-0 bg-cover bg-center grayscale opacity-80"
                style={{ backgroundImage: "url('/images/about-designer.jpg')" }}
              />
              <div className="absolute inset-0 bg-linear-to-t from-black via-black/50 to-transparent lg:bg-[linear-gradient(to_right,rgba(0,0,0,0.85),rgba(0,0,0,0.15)_60%)]" />
              {/* subtle grain/grid */}
              <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-size-[24px_24px]" />

              {/* Overlay text inside the image */}
              <div className="absolute left-10 top-16 w-[240px] text-left">
                <p className="text-[11px] leading-normal text-white/65">
                  Temporarily used to fill a space where actual content will
                  eventually appear. It serves as a visual placeholder to help
                  designers and developers visualize the layout.
                </p>
              </div>

              {/* Signature */}
              <div className="absolute bottom-8 right-10">
                <p className="font-secondary text-[40px] leading-none text-white/85">
                  Martin Schleifen
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutUsWidget;


"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";

const collageItems = [
  {
    className:
      "left-[3%] top-6 h-[190px] w-[170px] md:left-[6%] md:top-8 md:h-[300px] md:w-[255px]",
    tone: "from-neutral-700 via-neutral-500 to-neutral-900",
    image: "/images/shop-collage-1.jpg",
  },
  {
    className:
      "right-[18%] top-6 h-[165px] w-[145px] md:right-[24%] md:top-8 md:h-[230px] md:w-[200px]",
    tone: "from-rose-900 via-orange-700 to-red-950",
    image: "/images/shop-collage-2.jpg",
  },
  {
    className:
      "right-[2%] top-16 h-[210px] w-[170px] md:right-[3.5%] md:top-20 md:h-[250px] md:w-[220px]",
    tone: "from-slate-800 via-zinc-700 to-neutral-950",
    image: "/images/shop-collage-3.jpg",
  },
  {
    className:
      "left-[3%] bottom-4 h-[120px] w-[120px] md:left-[6%] md:bottom-6 md:h-[160px] md:w-[150px]",
    tone: "from-slate-900 via-zinc-700 to-neutral-950",
    image: "/images/shop-collage-4.jpg",
  },
  {
    className:
      "left-[20%] bottom-4 h-[155px] w-[145px] md:left-[21%] md:bottom-6 md:h-[200px] md:w-[190px]",
    tone: "from-zinc-800 via-neutral-600 to-zinc-950",
    image: "/images/shop-collage-5.jpg",
  },
  {
    className:
      "right-[21%] bottom-4 h-[155px] w-[145px] md:right-[26%] md:bottom-10 md:h-[220px] md:w-[175px]",
    tone: "from-stone-700 via-zinc-500 to-neutral-900",
    image: "/images/shop-collage-6.jpg",
  },
  {
    className:
      "right-[2%] bottom-4 h-[160px] w-[155px] md:right-[4%] md:bottom-6 md:h-[175px] md:w-[220px]",
    tone: "from-red-950 via-rose-800 to-orange-900",
    image: "/images/shop-collage-7.jpg",
  },
];

export function HomeShopCollection() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!wrapperRef.current) return;

    const prefersReducedMotion =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      gsap.set(
        wrapperRef.current.querySelectorAll(".hsc-collage-block"),
        { opacity: 1, clearProps: "all" }
      );
      gsap.set(wrapperRef.current.querySelectorAll(".hsc-subtitle"), {
        opacity: 1,
        clearProps: "all",
      });
      gsap.set(wrapperRef.current.querySelectorAll(".hsc-headline"), {
        opacity: 1,
        clearProps: "all",
      });
      gsap.set(wrapperRef.current.querySelectorAll(".hsc-cta"), {
        opacity: 1,
        clearProps: "all",
      });
      return;
    }

    const ctx = gsap.context(() => {
      // Start hidden; reveal happens when section enters viewport.
      gsap.set(".hsc-collage-block", { opacity: 0 });
      gsap.set(".hsc-subtitle", { opacity: 0, y: 14 });
      gsap.set(".hsc-headline", { opacity: 0, y: 18 });
      gsap.set(".hsc-cta", { opacity: 0, y: 12 });
    }, wrapperRef);

    let started = false;
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (!entry?.isIntersecting || started) return;
        started = true;

        const blocks = gsap.utils.toArray<HTMLDivElement>(
          ".hsc-collage-block"
        );

        blocks.forEach((block, i) => {
          gsap.fromTo(
            block,
            { opacity: 0, y: 42 + i * 4, scale: 0.96 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.9,
              delay: i * 0.06,
              ease: "power3.out",
            }
          );

          // Gentle float to feel alive (starts after reveal).
          gsap.to(block, {
            x: (i % 3 - 1) * 4,
            y: i % 2 === 0 ? -10 : 10,
            duration: 4.5 + i * 0.15,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            delay: i * 0.06 + 1.0,
          });
        });

        gsap.fromTo(
          ".hsc-subtitle",
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: 0.12,
            ease: "power2.out",
          }
        );
        gsap.fromTo(
          ".hsc-headline",
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            delay: 0.22,
            ease: "power2.out",
          }
        );
        gsap.fromTo(
          ".hsc-cta",
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: 0.35,
            ease: "power2.out",
          }
        );
      },
      { threshold: 0.2 }
    );

    observer.observe(wrapperRef.current);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section className="relative isolate overflow-hidden px-3 pt-16 pb-24 md:px-8 md:pt-20 md:pb-28">
      <div
        ref={wrapperRef}
        className="container relative flex h-[630px] w-full items-center justify-center overflow-hidden md:h-[760px]"
      >
        {collageItems.map((item, index) => (
          <div
            key={`${item.className}-${index}`}
            className={`hsc-collage-block absolute overflow-hidden border border-white/10 ${item.className} opacity-0`}
          >
            <div
              className="absolute inset-0 bg-cover bg-center grayscale opacity-60 transition-transform duration-700 hover:scale-105"
              style={{ backgroundImage: `url('${item.image}')` }}
            />
            <div className="absolute inset-0 bg-black/35" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.18),transparent_55%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-size-[14px_14px] opacity-25" />
          </div>
        ))}

        <div className="relative z-10 flex flex-col items-center text-center">
          <p className="hsc-subtitle mb-4 opacity-0 text-[11px] tracking-[0.22em] text-white/75 uppercase md:text-sm">
            New Releases
            <span className="mx-2 text-white/35">——</span>
            Curated By
          </p>
          <h2 className="hsc-headline opacity-0 font-secondary text-[64px] leading-[0.9] text-white md:text-[108px]">
            Martin Schleifen
          </h2>
          <Link
            href="/shop"
            className="hsc-cta mt-6 opacity-0 text-[11px] tracking-[0.2em] text-white/80 uppercase underline underline-offset-4 transition hover:text-white md:text-sm"
          >
            Shop Collection
          </Link>
        </div>
      </div>
    </section>
  );
}

export default HomeShopCollection;

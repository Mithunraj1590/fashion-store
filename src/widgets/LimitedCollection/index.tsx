"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const cards = [
  {
    id: "p1",
    title: "Structured Blazer",
    price: "$295",
    description:
      "A sharply tailored blazer with clean lines and a modern silhouette for day-to-night wear.",
    image: "/images/bg1.png",
  },
  {
    id: "p2",
    title: "Draped Shirt",
    price: "$180",
    description:
      "Lightweight draped shirt crafted for elegant movement and refined layering.",
    image: "/images/bg2.png",
  },
];

export function LimitedCollection() {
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

      tl.from(".limited-head", {
        opacity: 0,
        y: 18,
        duration: 0.5,
        ease: "power2.out",
      })
        .from(
          ".limited-copy",
          { opacity: 0, y: 16, duration: 0.45, ease: "power2.out" },
          "-=0.2"
        )
        .from(
          ".limited-card",
          {
            opacity: 0,
            y: 34,
            duration: 0.65,
            ease: "power3.out",
            stagger: 0.12,
          },
          "-=0.15"
        )
        .from(
          ".limited-watermark",
          { opacity: 0, y: 20, duration: 0.5, ease: "power2.out" },
          "-=0.3"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden bg-[#040404] px-5 py-14 pb-28 text-white md:px-8 md:pb-36 lg:px-10"
    >
      <div className="container">
        <div className="limited-head mb-14 flex items-center justify-between border-b border-white/20 pb-4">
          <p className="text-3xl uppercase tracking-[0.08em] text-white/90">
            XVI
          </p>
          <p className="text-lg uppercase tracking-[0.08em] text-white/90">
            Limited Collection
          </p>
        </div>

        <div className="relative z-10 h-full md:min-h-[700px]">
          <p className="limited-copy mb-10 max-w-[320px] text-sm leading-relaxed text-white/65 md:mb-0 md:pt-24">
            A placeholder text is a block of nonsensical or meaningless text
            that is temporarily used to fill a space where actual content will
            eventually appear.
          </p>

          <article className="limited-card mb-8 md:absolute top-[150px] md:left-[42%] md:mb-0 md:w-[26vw] md:min-w-[340px] md:max-w-[360px]">
            <Link
              href={`/product/${cards[0].id}`}
              className="group block relative h-[420px] w-full overflow-hidden"
            >
              <Image
                src={cards[0].image}
                alt={cards[0].title}
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="parallax-media object-cover grayscale transition-transform duration-700 group-hover:scale-105 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-transparent" />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-white/65">
              {cards[0].description}
            </p>
            <div className="mt-4 flex items-end justify-between border-b border-white/30 pb-3">
              <div>
                <Link
                  href={`/product/${cards[0].id}`}
                  className="text-[18px] font-light uppercase tracking-[0.05em] transition hover:text-white/75 hover:underline"
                >
                  {cards[0].title}
                </Link>
                <p className="mt-1 text-[18px]">{cards[0].price}</p>
              </div>
              <Link
                href={`/product/${cards[0].id}`}
                className="group inline-flex items-center gap-2 text-[18px] uppercase hover:text-white/80"
              >
                <span>View Piece</span>
                <span className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1">
                  ↗
                </span>
              </Link>
            </div>
          </article>

          <article className="limited-card md:absolute md:right-0 md:top-0 md:w-[25vw] md:min-w-[360px] md:max-w-[450px]">
            <Link
              href={`/product/${cards[1].id}`}
              className="group block relative h-[360px] w-full overflow-hidden"
            >
              <Image
                src={cards[1].image}
                alt={cards[1].title}
                fill
                sizes="(max-width: 768px) 100vw, 450px"
                className="parallax-media object-cover grayscale transition-transform duration-700 group-hover:scale-105 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-transparent" />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-white/65">
              {cards[1].description}
            </p>
            <div className="mt-4 flex items-end justify-between border-b border-white/30 pb-3">
              <div>
                <Link
                  href={`/product/${cards[1].id}`}
                  className="text-[18px] font-light uppercase tracking-[0.05em] transition hover:text-white/75 hover:underline"
                >
                  {cards[1].title}
                </Link>
                <p className="mt-1 text-[18px]">{cards[1].price}</p>
              </div>
              <Link
                href={`/product/${cards[1].id}`}
                className="group inline-flex items-center gap-2 text-[18px] uppercase hover:text-white/80"
              >
                <span>View Piece</span>
                <span className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1">
                  ↗
                </span>
              </Link>
            </div>
          </article>
        </div>

        <p
          aria-hidden="true"
          className="limited-watermark pointer-events-none absolute bottom-3 left-3 pb-[100px] text-[22vw] leading-[0.95] text-white/8 md:text-[16vw]"
        >
          Trumung
        </p>
      </div>
    </section>
  );
}

export default LimitedCollection;

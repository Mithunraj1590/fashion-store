"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const locations = [
  {
    area: "East Village",
    city: "New York",
    href: "/shop",
    image: "/images/bg1.png",
    position: "center 2%",
  },
  {
    area: "Koreatown",
    city: "Los Angeles",
    href: "/shop",
    image: "/images/bg2.png",
    position: "center 2%",
  },
];

export function HomeBanner() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(".hb-item", {
        y: 42,
        opacity: 0,
        duration: 0.8,
        stagger: 0.16,
        ease: "power3.out",
      })
        .from(
          ".hb-image",
          {
            scale: 1.08,
            opacity: 0.7,
            duration: 1.0,
            stagger: 0.16,
            ease: "power2.out",
          },
          "<"
        )
        .from(
          ".hb-copy",
          {
            y: 20,
            opacity: 0,
            duration: 0.65,
            stagger: 0.12,
            ease: "power2.out",
          },
          "-=0.55"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full pt-[30px]">
      <div className="grid w-full grid-cols-1 md:grid-cols-2">
        {locations.map((item, idx) => (
          <Link
            key={item.city}
            href={item.href}
            aria-label={`${item.area} — ${item.city}`}
            className="hb-item group relative h-[calc(100vh-130px)] min-h-[560px] overflow-hidden"
          >
            <div className="hb-image parallax-media absolute inset-0 transition-transform duration-700 group-hover:scale-105">
              <Image
                src={item.image}
                alt={`${item.area} ${item.city}`}
                fill
                priority={idx === 0}
                fetchPriority={idx === 0 ? "high" : "auto"}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-top"
              />
            </div>
            <div className="absolute inset-0 bg-black/30 transition-colors duration-300 group-hover:bg-black/20" />

            <div className="hb-copy absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-white">
              <p className="mb-2 text-[34px] font-primary uppercase tracking-[0.14em] md:text-[22px]">
                {item.area}
              </p>
              <h2 className="text-5xl font-secondary tracking-[0.03em] md:text-7xl">
                {item.city}
              </h2>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default HomeBanner;

"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { products } from "../../data/products";

function useSectionReveal(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!ref.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const nodes = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      gsap.from(nodes, {
        y: 24,
        opacity: 0,
        duration: 0.55,
        ease: "power2.out",
        stagger: 0.08,
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [ref]);
}

export function ShopHeroWidget() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useSectionReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden px-3 pt-16 pb-14 md:px-8 md:pt-20"
    >
      <div className="container">
        <div
          data-reveal
          className="mb-14 flex items-center justify-between border-b border-white/20 pb-4"
        >
          <p className="text-3xl font-semibold uppercase tracking-[0.08em] text-white/90">
            XIX
          </p>
          <p className="text-lg font-medium uppercase tracking-[0.08em] text-white/90">
            SHOP
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          <div
            data-reveal
            className="relative h-[420px] overflow-hidden border border-white/10 bg-cover bg-center grayscale md:h-[520px]"
            style={{ backgroundImage: "url('/images/shop-collage-1.jpg')" }}
          />
          <div className="flex flex-col justify-center">
            <p data-reveal className="text-[12px] tracking-[0.24em] text-white/60 uppercase">
              Curated Drop
            </p>
            <h1
              data-reveal
              className="font-secondary mt-4 text-[52px] leading-[0.9] text-white md:text-[82px]"
            >
              Shop New Arrivals
            </h1>
            <p
              data-reveal
              className="mt-5 max-w-[520px] text-sm leading-[1.6] text-white/60"
            >
              Browse elevated essentials and statement silhouettes selected for
              this season&apos;s edit.
            </p>
            <Link
              href="#collection"
              data-reveal
              className="mt-6 inline-block text-[12px] tracking-[0.2em] text-white/80 underline underline-offset-4 transition hover:text-white"
            >
              Explore Collection
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ShopGridWidget() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useSectionReveal(sectionRef);
  return (
    <section id="collection" ref={sectionRef} className="px-3 pb-20 md:px-8 md:pb-28">
      <div className="container grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <article key={product.id} data-reveal className="group">
            <Link
              href={`/product/${product.id}`}
              className="block h-[300px] overflow-hidden border border-white/10 bg-linear-to-br from-neutral-900 via-neutral-800 to-neutral-950 md:h-[360px]"
              style={{
                backgroundImage: product.image
                  ? `url("${encodeURI(product.image)}")`
                  : undefined,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            <div className="mt-3 flex items-end justify-between">
              <p className="text-[14px] tracking-widest text-white/85 uppercase">
                {product.name}
              </p>
              <span className="text-[13px] text-white/60">${product.price}</span>
            </div>
            <Link
              href={`/product/${product.id}`}
              className="mt-2 inline-block text-xs tracking-[0.14em] text-white/70 uppercase underline underline-offset-4"
            >
              View details
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}


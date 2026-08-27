"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function useSectionReveal(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!ref.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const nodes = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      gsap.from(nodes, {
        y: 22,
        opacity: 0,
        duration: 0.52,
        ease: "power2.out",
        stagger: 0.08,
        scrollTrigger: {
          trigger: ref.current,
          start: "top 82%",
          toggleActions: "play none none reverse",
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [ref]);
}

export function AboutHeroWidget() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useSectionReveal(sectionRef);
  return (
    <section ref={sectionRef} className="px-3 pt-16 pb-14 md:px-8 md:pt-20">
      <div className="container">
        <div data-reveal className="mb-14 flex items-center justify-between border-b border-white/20 pb-4">
          <p className="text-3xl font-semibold uppercase tracking-[0.08em] text-white/90">
            XXI
          </p>
          <p className="text-lg font-medium uppercase tracking-[0.08em] text-white/90">
            ABOUT
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          <div
            data-reveal
            className="h-[420px] overflow-hidden border border-white/10 bg-cover bg-center grayscale md:h-[520px]"
            style={{ backgroundImage: "url('/images/about-hero.jpg')" }}
          />
          <div className="flex flex-col justify-center">
            <p data-reveal className="text-[12px] tracking-[0.24em] text-white/60 uppercase">
              Brand Story
            </p>
            <h1 data-reveal className="font-secondary mt-4 text-[56px] leading-[0.92] text-white md:text-[90px]">
              Built on Detail
            </h1>
            <p data-reveal className="mt-5 max-w-[520px] text-sm leading-[1.6] text-white/60">
              We create directional pieces with a focus on craftsmanship,
              restraint, and timeless silhouettes.
            </p>
            <Link
              href="#manifesto"
              data-reveal
              className="mt-6 inline-block text-[12px] tracking-[0.2em] text-white/80 underline underline-offset-4 transition hover:text-white"
            >
              Read Manifesto
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutValuesWidget() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useSectionReveal(sectionRef);
  const values = [
    { title: "Craft", text: "Purposeful construction and material integrity." },
    { title: "Form", text: "Silhouettes designed to move with confidence." },
    { title: "Vision", text: "A modern archive with editorial perspective." },
  ];

  return (
    <section ref={sectionRef} className="px-3 pb-20 md:px-8 md:pb-28">
      <div className="container grid grid-cols-1 gap-6 md:grid-cols-3">
        {values.map((value) => (
          <article
            key={value.title}
            data-reveal
            className="border border-white/10 bg-black/30 p-6"
          >
            <h2 className="text-xl tracking-[0.08em] text-white/90 uppercase">
              {value.title}
            </h2>
            <p className="mt-3 text-sm leading-[1.6] text-white/60">
              {value.text}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function AboutTimelineWidget() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useSectionReveal(sectionRef);
  const milestones = [
    {
      year: "2019",
      title: "Founded",
      text: "Started as a small editorial-driven label with a focus on directional essentials.",
    },
    {
      year: "2021",
      title: "First Global Drop",
      text: "Released our first international capsule collection with limited quantities.",
    },
    {
      year: "2024",
      title: "Studio Expansion",
      text: "Expanded our design studio to support deeper experimentation in materials.",
    },
  ];

  return (
    <section ref={sectionRef} className="px-3 py-14 md:px-8 md:py-20">
      <div className="container">
        <div data-reveal className="mb-10 flex items-center justify-between border-b border-white/15 pb-4">
          <p className="text-sm tracking-[0.22em] text-white/60 uppercase">
            Timeline
          </p>
          <p className="text-sm tracking-[0.22em] text-white/60 uppercase">
            Milestones
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {milestones.map((item) => (
            <article
              key={item.year}
              data-reveal
              className="border border-white/10 bg-black/20 p-6"
            >
              <p className="text-xs tracking-[0.22em] text-white/50 uppercase">
                {item.year}
              </p>
              <h3 className="mt-3 text-xl tracking-[0.08em] text-white/90 uppercase">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.6] text-white/60">
                {item.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutTeamWidget() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useSectionReveal(sectionRef);
  const team = ["Creative Director", "Styling Lead", "Material Research", "Art Production"];

  return (
    <section ref={sectionRef} className="px-3 py-14 md:px-8 md:py-20">
      <div className="container">
        <div data-reveal className="mb-10">
          <p className="text-[12px] tracking-[0.24em] text-white/60 uppercase">
            People
          </p>
          <h2 className="font-secondary mt-3 text-[46px] leading-[0.92] text-white md:text-[74px]">
            Team & Craft
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((role) => (
            <article key={role} data-reveal>
              <div className="h-[260px] border border-white/10 bg-linear-to-br from-neutral-900 via-neutral-800 to-neutral-950" />
              <p className="mt-3 text-sm tracking-[0.12em] text-white/80 uppercase">
                {role}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutManifestoWidget() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useSectionReveal(sectionRef);
  return (
    <section id="manifesto" ref={sectionRef} className="px-3 pb-24 md:px-8 md:pb-28">
      <div data-reveal className="container border border-white/10 bg-black/30 px-6 py-10 text-center md:px-10 md:py-14">
        <p className="text-[12px] tracking-[0.24em] text-white/60 uppercase">
          Manifesto
        </p>
        <h2 className="font-secondary mt-4 text-[46px] leading-[0.9] text-white md:text-[76px]">
          Design for Long Memory
        </h2>
        <p className="mx-auto mt-5 max-w-[700px] text-sm leading-[1.7] text-white/60">
          We believe in a wardrobe built slowly and intentionally. Every piece
          should carry meaning through cut, fabric, and story.
        </p>
        <Link
          href="/shop"
          className="mt-7 inline-block text-[12px] tracking-[0.2em] text-white/80 underline underline-offset-4 transition hover:text-white"
        >
          Explore Collection
        </Link>
      </div>
    </section>
  );
}


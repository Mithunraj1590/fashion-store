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
        duration: 0.5,
        ease: "power2.out",
        stagger: 0.07,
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

export function LookbookHeroWidget() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useSectionReveal(sectionRef);

  return (
    <section ref={sectionRef} className="px-3 pt-16 pb-14 md:px-8 md:pt-20">
      <div className="container">
        <div data-reveal className="mb-14 flex items-center justify-between border-b border-white/20 pb-4">
          <p className="text-3xl font-semibold uppercase tracking-[0.08em] text-white/90">
            XX
          </p>
          <p className="text-lg font-medium uppercase tracking-[0.08em] text-white/90">
            LOOKBOOK
          </p>
        </div>
        <div className="text-center">
          <p data-reveal className="text-[12px] tracking-[0.24em] text-white/60 uppercase">
            Editorial Series
          </p>
          <h1 data-reveal className="font-secondary mt-4 text-[56px] leading-[0.9] text-white md:text-[96px]">
            Seasonal Frames
          </h1>
          <p data-reveal className="mx-auto mt-5 max-w-[620px] text-sm leading-[1.6] text-white/60">
            A visual journal of form, texture, and movement across our latest
            capsule drops.
          </p>
        </div>
      </div>
    </section>
  );
}

export function LookbookGalleryWidget() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useSectionReveal(sectionRef);
  return (
    <section ref={sectionRef} className="px-3 pb-20 md:px-8 md:pb-28">
      <div className="container grid grid-cols-1 gap-6 md:grid-cols-3">
        <div data-reveal className="h-[520px] border border-white/10 bg-linear-to-br from-neutral-900 via-neutral-800 to-neutral-950" />
        <div data-reveal className="h-[520px] border border-white/10 bg-linear-to-br from-neutral-900 via-neutral-800 to-neutral-950" />
        <div data-reveal className="h-[520px] border border-white/10 bg-linear-to-br from-neutral-900 via-neutral-800 to-neutral-950" />
      </div>
      <div data-reveal className="container mt-8 text-center">
        <Link
          href="#"
          className="inline-block text-[12px] tracking-[0.2em] text-white/80 underline underline-offset-4 transition hover:text-white"
        >
          View Full Story
        </Link>
      </div>
    </section>
  );
}

export function LookbookStorylineWidget() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useSectionReveal(sectionRef);
  const lines = [
    "Frame 01 — Studio contrasts",
    "Frame 02 — Metallic evening",
    "Frame 03 — Structured silhouettes",
    "Frame 04 — Monochrome archive",
  ];

  return (
    <section ref={sectionRef} className="px-3 py-14 md:px-8 md:py-20">
      <div className="container">
        <div data-reveal className="mb-8 flex items-center justify-between border-b border-white/15 pb-4">
          <p className="text-sm tracking-[0.22em] text-white/60 uppercase">
            Sequence
          </p>
          <p className="text-sm tracking-[0.22em] text-white/60 uppercase">
            Storyline
          </p>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {lines.map((line) => (
            <div
              data-reveal
              key={line}
              className="border border-white/10 bg-black/20 px-5 py-4 text-sm tracking-[0.08em] text-white/80 uppercase"
            >
              {line}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LookbookNotesWidget() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useSectionReveal(sectionRef);
  const notes = [
    {
      title: "Light",
      text: "A study in controlled contrast and soft reflections.",
    },
    {
      title: "Tailoring",
      text: "Sharper lines and relaxed forms in balance.",
    },
    {
      title: "Texture",
      text: "Layered surfaces with editorial restraint.",
    },
  ];

  return (
    <section ref={sectionRef} className="px-3 py-14 md:px-8 md:py-20">
      <div className="container grid grid-cols-1 gap-6 md:grid-cols-3">
        {notes.map((note) => (
          <article
            key={note.title}
            data-reveal
            className="border border-white/10 bg-black/30 p-6"
          >
            <h3 className="text-xl tracking-[0.08em] text-white/90 uppercase">
              {note.title}
            </h3>
            <p className="mt-3 text-sm leading-[1.6] text-white/60">
              {note.text}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function LookbookCtaWidget() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useSectionReveal(sectionRef);
  return (
    <section ref={sectionRef} className="px-3 pb-24 md:px-8 md:pb-28">
      <div data-reveal className="container border border-white/10 bg-black/30 px-6 py-10 text-center md:px-10 md:py-14">
        <p className="text-[12px] tracking-[0.24em] text-white/60 uppercase">
          Continue Exploring
        </p>
        <h2 className="font-secondary mt-4 text-[44px] leading-[0.92] text-white md:text-[72px]">
          The Full Lookbook
        </h2>
        <p className="mx-auto mt-5 max-w-[700px] text-sm leading-[1.7] text-white/60">
          Dive deeper into each editorial drop and discover the references that
          shape every frame.
        </p>
        <Link
          href="#"
          className="mt-7 inline-block text-[12px] tracking-[0.2em] text-white/80 underline underline-offset-4 transition hover:text-white"
        >
          Open Archive
        </Link>
      </div>
    </section>
  );
}


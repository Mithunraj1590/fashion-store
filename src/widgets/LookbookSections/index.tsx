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

const galleryItems = [
  {
    image: "/images/lookbook-1.jpg",
    title: "Frame 01 — Modern Silhouette",
    tag: "Drop XVI",
  },
  {
    image: "/images/lookbook-2.jpg",
    title: "Frame 02 — Tailored Evening",
    tag: "Editorial",
  },
  {
    image: "/images/lookbook-3.jpg",
    title: "Frame 03 — Street Architecture",
    tag: "Capsule",
  },
];

export function LookbookGalleryWidget() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useSectionReveal(sectionRef);
  return (
    <section ref={sectionRef} className="px-3 pb-20 md:px-8 md:pb-28">
      <div className="container grid grid-cols-1 gap-6 md:grid-cols-3">
        {galleryItems.map((item, i) => (
          <div
            key={i}
            data-reveal
            className="group relative h-[520px] overflow-hidden border border-white/10 bg-[#0a0a0a]"
          >
            <div
              className="absolute inset-0 bg-cover bg-center grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
              style={{ backgroundImage: `url('${item.image}')` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-60" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-[10px] tracking-[0.2em] text-white/60 uppercase">
                {item.tag}
              </p>
              <h3 className="mt-1 text-sm font-medium tracking-[0.08em] text-white uppercase">
                {item.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
      <div data-reveal className="container mt-8 text-center">
        <Link
          href="#storylines"
          className="inline-block text-[12px] tracking-[0.2em] text-white/80 underline underline-offset-4 transition hover:text-white"
        >
          View Full Story
        </Link>
      </div>
    </section>
  );
}

const storylines = [
  {
    title: "Frame 01 — Studio contrasts",
    image: "/images/lookbook-frame-1.jpg",
    desc: "Precision light and bold silhouettes.",
  },
  {
    title: "Frame 02 — Metallic evening",
    image: "/images/lookbook-frame-2.jpg",
    desc: "Reflective textures capturing ambient glow.",
  },
  {
    title: "Frame 03 — Structured silhouettes",
    image: "/images/lookbook-frame-3.jpg",
    desc: "Tailored lines with relaxed movement.",
  },
  {
    title: "Frame 04 — Monochrome archive",
    image: "/images/lookbook-frame-4.jpg",
    desc: "Timeless black and white architectural aesthetic.",
  },
];

export function LookbookStorylineWidget() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useSectionReveal(sectionRef);

  return (
    <section id="storylines" ref={sectionRef} className="px-3 py-14 md:px-8 md:py-20">
      <div className="container">
        <div data-reveal className="mb-8 flex items-center justify-between border-b border-white/15 pb-4">
          <p className="text-sm tracking-[0.22em] text-white/60 uppercase">
            Sequence
          </p>
          <p className="text-sm tracking-[0.22em] text-white/60 uppercase">
            Storyline
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {storylines.map((item) => (
            <div
              data-reveal
              key={item.title}
              className="group flex flex-col md:flex-row items-center gap-4 border border-white/10 bg-black/30 p-4 transition duration-300 hover:border-white/25"
            >
              <div
                className="h-32 w-full md:w-36 shrink-0 overflow-hidden bg-cover bg-center grayscale transition duration-500 group-hover:grayscale-0 group-hover:scale-105"
                style={{ backgroundImage: `url('${item.image}')` }}
              />
              <div>
                <p className="text-sm tracking-[0.08em] text-white/90 uppercase font-medium">
                  {item.title}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-white/55">
                  {item.desc}
                </p>
              </div>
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
          href="/shop"
          className="mt-7 inline-block text-[12px] tracking-[0.2em] text-white/80 underline underline-offset-4 transition hover:text-white"
        >
          Open Archive
        </Link>
      </div>
    </section>
  );
}


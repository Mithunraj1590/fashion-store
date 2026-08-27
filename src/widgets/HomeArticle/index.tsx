"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "swiper/css";

type ChroniclesCard = {
  topLabel: string;
  bottomLabel: string;
  paragraph: string;
  imageUrl: string;
};

type ChroniclesSlide = {
  issueNo: string;
  previewNo: string;
  title: string;
  description: string;
  ctaLabel: string;
  imageUrl: string;
  cards: ChroniclesCard[];
};

const slidesData: ChroniclesSlide[] = [
  {
    issueNo: "N°001",
    previewNo: "N°002",
    title: "MIDNIGHT CHRONICLES",
    description:
      "A placeholder text is a block of nonsensical or meaningless text that is temporarily used to fill a space where actual content will eventually appear. It serves as a visual placeholder to help designers and developers visualize the layout of a website, document, or other design project before the final content is added.",
    ctaLabel: "READ MORE",
    imageUrl: "/images/blog1 (1).png",
    cards: [
      {
        topLabel: "NEW YORK",
        bottomLabel: "FASHION WEEK",
        paragraph:
          "A curated look from the runway—styled for midnight scenes and bright city lights.",
        imageUrl: "/images/blog1 (2).png",
      },
      {
        topLabel: "N°003",
        bottomLabel: "HEADLINE",
        paragraph:
          "Editorial notes on silhouette, texture, and the quiet confidence of evening wear.",
        imageUrl: "/images/blog1 (3).png",
      },
      {
        topLabel: "N°004",
        bottomLabel: "HEADLINE",
        paragraph:
          "Highlights from the archive—where sharp tailoring meets soft shadows.",
        imageUrl: "/images/blog1 (4).png",
      },
      {
        topLabel: "N°005",
        bottomLabel: "HEADLINE",
        paragraph:
          "A midnight story in motion—constructed details and a clean, graphic finish.",
        imageUrl: "/images/blog1 (5).png",
      },
    ],
  },
  {
    issueNo: "N°002",
    previewNo: "N°003",
    title: "MIDNIGHT CHRONICLES",
    description:
      "Another placeholder paragraph to simulate a second editorial issue. This slide exists so you can verify that the right-side content is actually syncing with the swiper state.",
    ctaLabel: "READ MORE",
    imageUrl: "/images/blog1 (1).png",
    cards: [
      {
        topLabel: "PARIS",
        bottomLabel: "ATELIER",
        paragraph:
          "Workshop impressions—precision cuts, refined fabrics, and a restrained glow.",
        imageUrl: "/images/blog1 (2).png",
      },
      {
        topLabel: "N°005",
        bottomLabel: "HEADLINE",
        paragraph:
          "A new headline chapter—where the night edits itself into form.",
        imageUrl: "/images/blog1 (3).png",
      },
      {
        topLabel: "N°006",
        bottomLabel: "HEADLINE",
        paragraph:
          "After-hours highlights—minimal, modern, and made to travel through city light.",
        imageUrl: "/images/blog1 (4).png",
      },
    ],
  },
];

function SlideImage({ imageUrl }: { imageUrl: string }) {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-linear-to-br from-neutral-900 via-neutral-800 to-neutral-950"
        aria-hidden
      />
      <div
        className="parallax-media absolute inset-0 bg-cover bg-center grayscale"
        style={{
          // CSS url(...) breaks if the filename contains spaces; encode it.
          backgroundImage: imageUrl
            ? `url("${encodeURI(imageUrl)}")`
            : undefined,
        }}
        aria-hidden
      />
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0) 55%)",
        }}
        aria-hidden
      />
      <div
        className="absolute inset-0 opacity-25 bg-[linear-gradient(to_right,rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-size-[22px_22px]"
        aria-hidden
      />
    </div>
  );
}

export function HomeAricle() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const slide = slidesData[0];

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

      tl.from(".ha-head", { opacity: 0, y: 16, duration: 0.45, ease: "power2.out" })
        .from(
          ".ha-left-image",
          { opacity: 0, y: 30, duration: 0.6, ease: "power3.out" },
          "-=0.2"
        )
        .from(
          ".ha-right-panel",
          { opacity: 0, y: 22, duration: 0.55, ease: "power3.out" },
          "-=0.35"
        )
        .from(
          ".ha-card",
          {
            opacity: 0,
            y: 16,
            duration: 0.4,
            ease: "power2.out",
            stagger: 0.08,
          },
          "-=0.2"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="px-3 py-10 md:px-8 md:py-14">
      <div className="container">
        <div className="ha-head mb-14 flex items-center justify-between border-b border-white/20 pb-4">
          <p className="text-3xl font-semibold uppercase tracking-[0.08em] text-white/90">
            XVII
          </p>
          <p className="text-lg font-medium uppercase tracking-[0.08em] text-white/90">
            NEWSLETTER
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-10">
          {/* Left: slide image */}
          <div className="ha-left-image relative h-[430px] overflow-hidden md:h-[520px]">
            <SlideImage imageUrl={slide.imageUrl} />

            {/* Decorative overlay on the left image */}
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute left-0 top-0 h-full w-[2px] bg-white/10" />
              <div className="absolute left-0 top-[16px] h-px w-[90%] bg-white/10" />
            </div>
          </div>

          {/* Right: slide content */}
          <div className="ha-right-panel relative h-full">
            <div className="h-full rounded-none border border-white/5 bg-black/30 px-2 py-2 md:px-4 md:py-4">
              <p className="mb-3 text-[12px] tracking-[0.26em] text-white/65">
                {slide.issueNo}
              </p>

              <h3 className="font-secondary text-[40px] leading-none text-white md:text-[60px]">
                {slide.title}
              </h3>

              <p className="mt-4 max-w-[520px] text-[12px] leading-[1.55] text-white/65 md:text-[13px]">
                {slide.description}
              </p>

              <Link
                href="/lookbook"
                className="mt-5 inline-block text-[12px] tracking-[0.22em] text-white/80 underline underline-offset-4 transition hover:text-white"
              >
                {slide.ctaLabel}
              </Link>

              <div className="mt-6">
                <Swiper
                  slidesPerView={3}
                  spaceBetween={12}
                  speed={700}
                  watchSlidesProgress
                  breakpoints={{
                    0: { slidesPerView: 1 },
                    640: { slidesPerView: 2 },
                    1024: { slidesPerView: 3 },
                  }}
                >
                  {slide.cards.map((card, idx) => (
                    <SwiperSlide key={`${card.topLabel}-${idx}`}>
                      <div className="ha-card group">
                        <div className="relative h-[162px] w-full overflow-hidden bg-black">
                          <div
                            className="parallax-media absolute inset-0 bg-cover bg-center grayscale opacity-95"
                            style={{
                              backgroundImage: card.imageUrl
                                ? `url("${encodeURI(card.imageUrl)}")`
                                : undefined,
                            }}
                          />
                          <div className="absolute inset-0 bg-linear-to-br from-neutral-900 via-neutral-800 to-neutral-950 opacity-40" />
                          <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity group-hover:opacity-20" />
                        </div>
                        <div className="mt-3">
                          <p className="text-[10px] leading-[1.1] text-white/75">
                            {card.topLabel} — {card.bottomLabel}
                          </p>
                          <p
                            className="mt-1 text-[10px] leading-[1.2] text-white/55"
                            style={{
                              display: "-webkit-box",
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: "vertical",
                              overflow: "hidden",
                            }}
                          >
                            {card.paragraph}
                          </p>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>

             
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeAricle;


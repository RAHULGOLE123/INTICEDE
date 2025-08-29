"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import Lenis from "@studio-freight/lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const timelineData = [
  {
    year: 2016,
    title: "Founding of Inticede BSD",
    image: "/assets/about-us/yusuf.png",
    description:
      "Inticede BSD Pvt. Ltd. is officially\n incorporated in Maharashtra as a \nbold venture to transform\n intimatewear sourcing in India.\n Envisioned as a bridge between\n design and manufacturing, it set out \nto serve lingerie and swimwear\n brands globally.",
  },
  {
    year: 2020,
    title: "FIRST BIG PLATFORM BREAKTHROUGH",
    image: "/assets/about-us/Timeline2.jpg",
    description:
      "Inticede becomes a verified vendor\n on IndiaMART, tapping into a wider\n domestic network. This move marks\n the company's pivot from boutique\n clients to large-scale sourcing\n solutions, establishing ties with over\n 35 factories across India specialising\n in lingerie, trims, laces, and \nsustainable fabrics.",
  },
  {
    year: 2022,
    title: "GOING GLOBAL WITH LITTLE LACEY",
    image: "/assets/about-us/Timeline3.jpg",
    description:
      "Homegrown lingerie label Little\n Lacey partners with Inticede for end-\nto-end development, marking a\n major leap in Inticede's domestic\n presence. The collaboration focuses\n on sustainable sourcing, modern\n silhouettes, and trend-aligned\n collections that cater to India's\nevolving intimatewear market.",
  },
  {
    year: 2023,
    title: "POWERHOUSE PARTNERSHIPS",
    image: "/assets/about-us/Timeline4.png",
    description: [
      "Two major partnerships go live:",
      "Zivame, one of India's largest intimatewear brands, partners with Inticede to streamline vendor consolidation and sampling.",
      "Clover Group, a rising force in luxury sleepwear, joins hands with Inticede to co-develop a capsule collection.",
      "This year also marks the launch of INTRIMS, Inticede's own trims division offering functional and aesthetic lingerie trims like\n\nLoop-a-Lock® and Foamscoop®.",
    ],
  },
  {
    year: 2024,
    title: "SHOWSTOPPER AT INTERFILIÈRE PARIS",
    image: "/assets/about-us/Timeline5.jpg",
    description:
      "Inticede debuts at Interfilière Paris,\n showcasing its in-house lingerie\n trims, biodegradable lace ranges,\n and tech-enabled design process. \nThe booth draws over 500 visitors\n and earns a special mention\n in Lingerie Insight for \"Innovative\n Vendor-Brand Collaboration.\"",
  },
];

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const horizontalRef = useRef<HTMLDivElement>(null);

 useEffect(() => {
  const lenis = new Lenis({
    lerp: 0.1,
    smoothWheel: true,
  });

  let rafId: number;
  const raf = (time: number) => {
    lenis.raf(time);
    rafId = requestAnimationFrame(raf);
  };
  rafId = requestAnimationFrame(raf);

  const ctx = gsap.context(() => {
    ScrollTrigger.matchMedia({
      "(min-width: 768px)": () => {
        const sections = horizontalRef.current;
        const totalSlides = timelineData.length;
        const horizontalScrollLength =
          sections instanceof HTMLElement
            ? sections.offsetWidth - window.innerWidth
            : 0;

        const markers = gsap.utils.toArray(".timeline-marker") as HTMLElement[];
        const titles = gsap.utils.toArray(".timeline-title") as HTMLElement[];
        let lastIndex = -1;

        gsap.to(sections, {
          x: () => `-${horizontalScrollLength}`,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: () => `+=${horizontalScrollLength}`,
            scrub: true,
            pin: true,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            snap: {
              snapTo: 1 / (totalSlides - 1),
              duration: 0.3,
            },
            onUpdate: (self) => {
              const newIndex = Math.round(self.progress * (totalSlides - 1));
              if (newIndex !== lastIndex) {
                if (lastIndex !== -1) {
                  gsap.to(markers[lastIndex], { color: "#d1d5db", scale: 1 });
                  gsap.to(titles[lastIndex], { autoAlpha: 0 });
                }
                gsap.to(markers[newIndex], {
                  color: "#1d4ed8",
                  scale: 1.1,
                  ease: "back.out(1.7)",
                });
                gsap.to(titles[newIndex], { autoAlpha: 1 });
                lastIndex = newIndex;
              }
            },
          },
        });
      },
    });
  }, containerRef);

  return () => {
    ctx.revert();
    cancelAnimationFrame(rafId);
    lenis.destroy();
  };
}, []);


  return (
    <section ref={containerRef} className="relative w-full bg-white md:h-screen md:overflow-hidden">
      <div
        ref={horizontalRef}
        className="flex h-full w-full flex-col md:w-[500vw] md:flex-row"
      >
        {timelineData.map((item) => (
          <div
            key={item.year}
            className="flex h-full w-screen shrink-0 items-start justify-center px-8 pb-8 pt-10 sm:px-12 sm:pt-14 md:px-16 md:pb-26 md:pt-25"
          >
            <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-8 sm:flex-row sm:gap-12 md:gap-16">
              <div className="w-full sm:w-1/2 max-w-sm h-102 grayscale transition-all duration-300 hover:grayscale-0">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={600}
                  height={460}
                  className="w-full h-full object-cover shadow-xl transition-transform duration-300 ease-in-out hover:scale-105"
                />
              </div>
              <div className="w-full sm:w-1/2 text-left sm:text-left">
                <p className="text-2xl font-semibold text-primary">{item.year}</p>
                <h4 className="mt-1 text-2xl md:text-3xl font-bold text-primary  font-Gloock">
                  {item.title}
                </h4>
                {Array.isArray(item.description) ? (
                  <ul className="mt-4 list-inside list-disc space-y-1 text-base text-black md:text-lg">
                    {item.description.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-base text-black md:text-lg">{item.description}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 hidden w-full md:block px-8 sm:px-12 md:p-16">
        <div className="relative mx-auto flex w-full max-w-5xl justify-between">
          {timelineData.map((item, index) => (
            <div
              key={index}
              className="group timeline-marker pointer-events-auto flex flex-col items-center text-gray-300"
            >
              <h4 className="timeline-title absolute bottom-full mb-4 w-48 text-center text-sm font-bold text-black opacity-0 transition-opacity duration-300 whitespace-nowrap">
                {item.title}
              </h4>
              <div className="relative flex justify-center">
                <div className="h-16 w-0.5 bg-current" />
                <div className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rotate-45 transform bg-current" />
              </div>
              <span className="mt-4 text-sm font-semibold text-current">
                {item.year}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
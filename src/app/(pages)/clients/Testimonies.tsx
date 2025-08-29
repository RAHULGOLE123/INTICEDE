"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// It's important to register the plugin once in your project
gsap.registerPlugin(ScrollTrigger);

const Testimonies = () => {
  // Refs for the elements we need to animate or use as triggers
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const scrollingDivRef = useRef<HTMLDivElement>(null);
  const titleContainerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  // An array of testimony objects for cleaner mapping
  const testimonyData = [
    {
      quote:
        "Inticede's design team truly understands how to merge creativity with market relevance. Their ability to interpret trends and translate them into commercially viable collections has made them an essential part of our development process.",
      author: "Creative Head, Global Intimatewear Brand",
    },
    {
      quote:
        "From sourcing specialty fabrics to managing complex production timelines, Inticede handles it all with precision and professionalism. We trust them implicitly to deliver on time and without compromising on quality.",
      author: "Head of Sourcing, Leading Comfortwear Retailer",
    },
    {
      quote:
        "The strategic insights provided by Inticede have been invaluable. They don't just source materials; they provide a roadmap for growth that has helped us scale our operations efficiently and sustainably.",
      author: "Founder, Emerging Lifestyle Brand",
    },
  ];

  // CHANGE 1: Defined an array for the card background colors.
  const cardColors = ["#D9D9D9", "#B3B4B8", "#727272"];

  useLayoutEffect(() => {
    // A gsap.context() lets us scope our animations for proper cleanup.
    const ctx = gsap.context(() => {
      // Check if all refs are populated before creating the animation.
      if (
        scrollingDivRef.current &&
        cardsContainerRef.current &&
        sectionRef.current &&
        titleContainerRef.current &&
        titleRef.current
      ) {
        ScrollTrigger.matchMedia({
          // 1. Desktop Animation (screens 768px and wider)
          "(min-width: 768px)": function () {
            const cards = scrollingDivRef.current;
            const container = cardsContainerRef.current;

            if (
              !cards ||
              !container ||
              !titleRef.current ||
              !titleContainerRef.current
            )
              return;

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: sectionRef.current,
                pin: true,
                scrub: 1,
                end: "+=2000",
                invalidateOnRefresh: true,
              },
            });

            // Part 1: The initial transition (title moves away, container expands).
            tl.to(titleRef.current, { y: -60, opacity: 0 })
              .to(titleContainerRef.current, { width: "0%" }, "<")
              .to(container, { width: "100%" }, "<");

            // Part 2: The horizontal scroll.
            tl.to(cards, {
              x: () => -(cards.scrollWidth - container.clientWidth),
              ease: "none",
            });
          },

          // 2. Mobile / Tablet Experience (screens narrower than 768px)
          "(max-width: 767px)": function () {
            const cards = scrollingDivRef.current;
            const container = cardsContainerRef.current;

            if (!cards || !container) return;

            gsap.to(cards, {
              x: () => -(cards.scrollWidth - container.clientWidth),
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                pin: true,
                scrub: 1,
                end: () => `+=${cards.scrollWidth - container.clientWidth}`,
                invalidateOnRefresh: true,
              },
            });
          },
        });
      }
    }, sectionRef); // Scoping the context to the main sectionRef.

    // The return function cleans up all GSAP animations and ScrollTriggers created in the context.
    return () => ctx.revert();
  }, []); // The empty dependency array ensures this effect runs only once on mount.

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white py-4 sm:py-6 md:py-10 px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-4 sm:gap-8 md:gap-12 items-start"
    >
      {/* Title Container */}
      <div ref={titleContainerRef} className="w-full md:w-1/3 text-center md:text-left">
        <h2 ref={titleRef} className="text-4xl md:text-5xl lg:text-6xl text-primary" style={{ fontFamily: 'Grown Personal Use Only, sans-serif' }}>
          Testimonies...
        </h2>
      </div>

      {/* Cards Container */}
      <div
        ref={cardsContainerRef}
        className="w-full overflow-hidden py-4 sm:py-6 md:py-10"
      >
        <div
          ref={scrollingDivRef}
          className="flex flex-nowrap gap-6 pr-4 w-max"
        >
          {testimonyData.map((testimony, i) => (
            <div
              key={i}
              // CHANGE 2: Removed static bg class and added dynamic inline style for the background color.
              className="rounded-2xl h-auto p-8 w-[400px] max-w-[60vw] flex-shrink-0 shadow-lg flex flex-col justify-center transition-transform duration-300 ease-in-out md:hover:-translate-y-2"
              style={{ backgroundColor: cardColors[i] }}
            >
              <p className="text-primary text-lg leading-loose" style={{ fontFamily: 'Montserrat Alternates, sans-serif' }}>
                {testimony.quote}
              </p>
              <p className="text-primary text-lg font-semibold mt-8" style={{ fontFamily: 'Montserrat Alternates, sans-serif' }}>
                — {testimony.author}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonies;

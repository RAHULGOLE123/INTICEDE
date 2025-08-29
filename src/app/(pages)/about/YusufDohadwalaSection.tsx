"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";

// A custom hook to detect when an element is in the viewport
const useIntersectionObserver = (options: IntersectionObserverInit) => {
  const containerRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      // Set visibility based on whether the element is intersecting or not.
      // This will make the animation replay every time it enters the viewport.
      setIsVisible(entry.isIntersecting);
    }, options);

    const currentRef = containerRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    // Cleanup function to unobserve the element
    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [containerRef, options]);

  return [containerRef, isVisible] as const;
};

export default function YusufDohadwalaSection() {
  // Use the custom hook to get a ref and the visibility state
  const [sectionRef, isVisible] = useIntersectionObserver({
    root: null, // observes intersections relative to the viewport
    rootMargin: "0px",
    threshold: 0.2, // Triggers when 20% of the element is visible
  });

  return (
    // Add a dynamic class 'is-visible' when the section enters the viewport
    <section
      ref={sectionRef}
      className={`w-full bg-white py-12 sm:py-20 px-4 overflow-hidden ${
        isVisible ? "is-visible" : ""
      }`}
    >
      <h2
        // FIX: Responsive font size for heading
        className="animated-item heading text-primary text-3xl sm:text-4xl lg:text-[48px] leading-tight font-normal text-center mb-8 sm:mb-12"
        style={{ fontFamily: 'Grown Personal Use Only' }}
      >
        Yusuf Dohadwala
      </h2>

      {/* FIX: Reduced gap on mobile */}
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-10">
        {/* FIX: Image is much smaller on mobile (w-60) and scales up to your original desktop size. */}
        <div className="animated-item image relative w-60 lg:w-[354px] max-w-full shrink-0 group aspect-[354/480]">
          <Image
            src="/assets/about-us/yusuf.png"
            alt="Yusuf Dohadwala"
            fill
            sizes="(max-width: 1024px) 90vw, 354px"
            priority
            className="object-cover transition-all duration-300 ease-in-out rounded-lg shadow-lg team-image-effect"
            onError={(e) => {
              e.currentTarget.src = "/assets/about-us/yusuf.png";
            }}
          />
        </div>

        {/* FIX: Text is centered on mobile and has smaller font sizes to fit. */}
        <div
          className="animated-item text-content max-w-2xl text-center lg:text-left text-sm lg:text-[18px] leading-relaxed lg:leading-[20.5px] text-black"
          style={{ fontFamily: 'Montserrat Alternates' }}
        >
          <p className="mb-2 sm:mb-3">
            Yusuf Dohadwala is the driving force behind Inticede BSD — a
            visionary with over 20 years of experience in the innerwear,
            comfortwear, and activewear industry.
          </p>

          <p className="mb-2 sm:mb-3">
            Personally connected with over 1,000+ brands and retailers across
            India and abroad, Yusuf has built more than just a company — he has
            shaped the ecosystem around it. His leadership bridges the gap
            between design, sourcing, and execution, empowering brands with
            strategic clarity and reliable systems.
          </p>

          <ul className="list-disc ml-5 mb-2 sm:mb-3 space-y-1 text-left">
            <li>CEO of the Intimate Apparel Association of India (IAAI)</li>
            <li>
              Joint Secretary (West) at FOHMMA (Federation of Hosiery
              Manufacturers Associations)
            </li>
            <li>
              Chief Organizer of major B2B trade shows like INTIMASIA, Source
              NXT, Lingerie Fashion Week, and Change Masters — bringing the
              industry together under one roof
            </li>
            <li>
              Chief Editor & Publisher of Inner Secrets, India&apos;s leading
              B2B magazine for intimatewear for over 20 years
            </li>
          </ul>

          <p>
            Under Yusuf&apos;s guidance, Inticede has become India&apos;s first
            and leading buying, sourcing, and design house dedicated to
            intimatewear — servicing 100+ brands and managing 200+ vendor
            partnerships globally.
          </p>
        </div>
      </div>
      <style jsx>{`
        /* --- Grayscale Hover Effect --- */
        .team-image-effect {
          filter: grayscale(100%);
          transition: filter 0.3s ease-in-out; /* Ensure transition is defined */
        }
        .group:hover .team-image-effect {
          filter: grayscale(0%);
        }

        /* --- Scroll-Triggered Animation --- */

        /* Initial state: elements are invisible and slightly moved */
        .animated-item {
          opacity: 0;
          transition: opacity 0.8s ease-out, transform 0.8s ease-out;
        }

        .heading {
          transform: translateY(50px);
        }

        .image {
          transform: translateX(-100px);
        }

        .text-content {
          transform: translateX(100px);
        }

        /* Staggered animation for children of text-content */
        .text-content > * {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }

        /* Final state: triggered when 'is-visible' class is added to the section */
        .is-visible .animated-item {
          opacity: 1;
          transform: translate(0, 0);
        }

        /* Apply delays to create the staggered effect */
        .is-visible .image,
        .is-visible .text-content {
          transition-delay: 0.2s;
        }

        .is-visible .text-content > * {
          opacity: 1;
          transform: translateY(0);
        }

        /* Stagger the children of the text content */
        .is-visible .text-content > p:nth-of-type(1) {
          transition-delay: 0.4s;
        }
        .is-visible .text-content > p:nth-of-type(2) {
          transition-delay: 0.5s;
        }
        .is-visible .text-content > ul {
          transition-delay: 0.6s;
        }
        .is-visible .text-content > p:nth-of-type(3) {
          transition-delay: 0.7s;
        }
      `}</style>
    </section>
  );
}

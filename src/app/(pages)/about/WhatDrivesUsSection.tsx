"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register the GSAP ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export default function WhatDrivesUsSection() {
  // Create refs for all elements we want to animate
  const sectionRef = useRef(null);
  const leftImageRef = useRef(null);
  const rightImageRef = useRef(null);
  const headingRef = useRef(null);
  const paragraphRef = useRef(null);

  useEffect(() => {
    // GSAP context for proper cleanup in React
    const ctx = gsap.context(() => {
      // A single timeline for all animations, triggered by the section
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%", // Start animation when top of the section is 70% from the viewport top
          toggleActions: "play none none none",
          once: true, // Animation runs only once
        },
      });

      // 1. Animate the side images
      tl.from(
        [leftImageRef.current, rightImageRef.current],
        {
          x: (index) => (index === 0 ? -50 : 50), // Animate from left/right
          opacity: 0,
          duration: 1,
          ease: "power2.out",
        },
        0.2 // Start with a small delay
      );

      // 2. Animate the heading text
      tl.from(
        headingRef.current,
        {
          y: 30, // Animate from bottom
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
        },
        0.4 // Start after the images begin animating
      );

      // 3. Animate the paragraph text, slightly after the heading
      tl.from(
        paragraphRef.current,
        {
          y: 20,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
        },
        "-=0.6" // Overlap animations for a smoother sequence
      );
    }, sectionRef); // Scope animations to the section component

    // Cleanup function to revert animations on component unmount
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white py-12 px-4 sm:px-6 lg:py-16 lg:px-8 flex flex-col items-center lg:flex-row lg:justify-center lg:items-center lg:gap-8 relative min-h-screen"
    >
      {/* Left Image - Unchanged */}
      <div
        ref={leftImageRef}
        className="flex-1 w-full h-[825px] relative hidden lg:block"
      >
        <Image
          src="/assets/about-us/left-image.jpg"
          alt="Left visual"
          fill
          className="object-cover"
        />
      </div>

      {/* Center Text */}
      <div className="max-w-2xl text-center shrink-0 flex flex-col justify-center items-center h-full">
        <h2
          ref={headingRef}
          className="text-primary text-4xl sm:text-4xl md:text-4xl lg:text-[50px] leading-tight lg:leading-[48.5px] font-normal mb-4 sm:mb-6"
          style={{ fontFamily: "Grown Personal Use Only" }}
        >
          What Drives Us
        </h2>
        {/* FIX: Using your original <p> tag with responsive <br/> tags. */}
        <p
          ref={paragraphRef}
          // FIX: Increased mobile font size to text-lg (20px)
          className="text-lg lg:text-[20px] leading-relaxed lg:leading-[30px] text-gray-800 font-normal text-center"
          style={{ fontFamily: "Montserrat Alternates" }}
        >
          Our vision is to be the most trusted global partner for{" "}
          <span className="hidden lg:inline">
            <br />
          </span>
          brands and retailers in the intimate apparel,
          <span className="hidden lg:inline">
            <br />
          </span>{" "}
          comfortwear, and sportswear industries—delivering
          <span className="hidden lg:inline">
            <br />
          </span>{" "}
          innovation, reliability, and long-term value across{" "}
          <span className="hidden lg:inline">
            <br />
          </span>
          the supply chain.
          <br />
          <br />
          We empower brands with end-to-end solutions from raw{" "}
          <span className="hidden lg:inline">
            <br />
          </span>
          materials to finished garments combining smart design,
          <span className="hidden lg:inline">
            <br />
          </span>{" "}
          responsible sourcing, and manufacturing excellence. By
          <span className="hidden lg:inline">
            <br />
          </span>{" "}
          staying at the forefront of material innovation, fit{" "}
          <span className="hidden lg:inline">
            <br />
          </span>
          engineering, and global trend insights, we enhance
          <span className="hidden lg:inline">
            <br />
          </span>{" "}
          product quality, accelerate speed to market, and ensure{" "}
          <span className="hidden lg:inline">
            <br />
          </span>
          sustainable growth.
          <br />
          <br />
          At Inticede, we are committed to delivering quality,
          <span className="hidden lg:inline">
            <br />
          </span>{" "}
          transparency, and timely execution at every stage of{" "}
          <span className="hidden lg:inline">
            <br />
          </span>
          development building long-term partnerships rooted in
          <span className="hidden lg:inline">
            <br />
          </span>{" "}
          trust, collaboration, and shared success.
        </p>
      </div>

      {/* Right Image - Unchanged */}
      <div
        ref={rightImageRef}
        className="flex-1 w-full h-[825px] relative hidden lg:block"
      >
        <Image
          src="/assets/about-us/right-image.jpg"
          alt="Right visual"
          fill
          className="object-cover"
        />
      </div>
    </section>
  );
}

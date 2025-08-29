"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    image: "/assets/about-us/part1.png",
    title: "Benefit from our deep expertise and global connections.",
    description:
      "We are a one-stop-shop providing complete sourcing solutions globally, managing each step in the global supply chain process for major intimate wear retailers, brands and manufacturers",
  },
  {
    image: "/assets/about-us/part3.png",
    title: "Bring your vision to life with our in-house design innovation and market foresight",
    description:
      "Backed by a skilled design and research team INTICEDE helps intimatewear brands, retailers and manufacturers develop innovative collections while staying ahead of domestic and global trends.",
  },
  {
    image: "/assets/about-us/part2.jpg",
    title: "Smart, secure, and on-time logistics globally aligned",
    description:
      "We manage end-to-end documentation, compliance, and global shipping- helping brands meet timelines efficiently while navigating both domestic and international supply chains with ease.",
  },
];

export default function PartneringAdvantagesSection() {
  const container = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container.current,
          start: "top 80%",
          toggleActions: "restart none none none",
        },
      });

      tl.from(".section-heading", {
        opacity: 0,
        y: 50,
        skewY: 3,
        duration: 1,
        ease: "power3.out",
      });

      tl.from(
        ".feature-card",
        {
          opacity: 0,
          y: 50,
          rotationZ: -5,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
        },
        "-=0.8"
      );
    },
    { scope: container }
  );

  return (
    <section
      ref={container}
      className="w-full bg-white py-5 text-center overflow-hidden"
    >
      <div className="max-w-full mx-auto px-4">
        <h2 className="section-heading text-primary text-[40px] sm:text-[44px] md:text-[48px] lg:text-[50px] leading-[48.5px] font-normal mb-6 font-Gloock">
          The unique advantages of partnering with <br />Inticede
        </h2>
      </div>

      <div className="flex flex-col md:flex-row flex-wrap justify-center items-start max-w-full mx-auto gap-8 px-4">
        {features.map((feature, index) => (
          <div
            key={index}
            className={`feature-card w-full ${
              index === 2 ? "md:w-full lg:w-[425px]" : "md:w-[45%] lg:w-[425px]"
            } flex flex-col items-center group`}  
          >
            {/* Image Container with constrained width */}
            <div className="relative w-full aspect-[425/355] max-w-[362px] sm:max-w-[400px] lg:mt-10 md:max-w-[450px] lg:max-w-[425px] mx-auto border-2 border-gray-200 rounded-2xl overflow-hidden shadow-md group-hover:shadow-lg transition-all duration-300 ease-in-out">
              <Image
                src={feature.image}
                alt={feature.title}
                fill
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
            </div>

            {/* Text Content - matches image width */}
            <div className="w-full max-w-[362px] sm:max-w-[400px] md:max-w-[450px] lg:max-w-[425px] mt-4 text-left">
              <h3 className="text-[20px] leading-[1.3] font-normal text-primary font-Gloock">
                {feature.title}
              </h3>
              <p className="mt-3 text-[14px] leading-[1.5] font-Montserrat text-black">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
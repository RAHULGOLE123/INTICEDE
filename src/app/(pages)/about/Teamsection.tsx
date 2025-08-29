"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import SwiperCore from "swiper";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "swiper/css";
import "swiper/css/pagination";

// Register the GSAP plugin
gsap.registerPlugin(ScrollTrigger);

const teamMembers = [
  {
    name: "Yusuf Dohadwala, Director",
    image: "/assets/about-us/yusuf2.png",
    bio: `Yusuf leads Inticede with strategic clarity, sharp\nindustry insight, and a deep understanding of\n intimatewear sourcing and production. With a\n legacy of over two decades, he brings a rare\n balance of creative instinct and operational\n precision.\n
As Director, he oversees vendor relationships,\n trend direction, client management, and global\n operations. His leadership style is hands-on yet\n empowering — making sure every process runs\n smoothly, and every brand feels supported.`,
  },
  {
    name: "Hetashree Solanki, Business Head",
    image: "/assets/about-us/Team2.jpg",
    bio: `With over 20 years of experience in fashion and \nsourcing, Hetashree brings a unique blend of\n design sensibility and business insight to\n Inticede. From styling Bollywood icons to leading\n her own couture label, her journey has been\n defined by creativity, precision, and purpose.\n
At Inticede, she leads sourcing, product\n development, and client relationships - building\n strong connections between 100+ global brands \nand over 1,000 suppliers across Asia. Known for\n her trend intuition and client-focused approach,\n Hetashree plays a key role in driving innovation\n across lingerie, loungewear, and activewear.`,
  },
  {
    name: "Nasir Momin, Head of Operations",
    image: "/assets/about-us/Team3.jpg",
    bio: `With over a decade at Inticede BSD, Nasiruddin\n Momin brings deep operational expertise and\n financial acumen to the company’s core. Starting\n as a Logistics Executive and rising to lead\n Operations and Logistics, he has been\n instrumental in shaping the backend systems\n that power Inticede’s seamless global delivery.\n
His background at Wipro BPO and training in\n accounting and Microsoft Office sharpened his\n eye for efficiency, detail, and process\n management - making him a key driver behind\n Inticede’s timely execution, cost control, and \nvendor coordination.`,
  },
];

export default function InticedeTeamSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // GSAP context for safe cleanup
    const ctx = gsap.context(() => {
      // Animate the main heading
      gsap.from(".team-section-heading", {
        opacity: 0,
        x: 50,
        duration: 0.8,
        scrollTrigger: {
          trigger: ".team-section-heading",
          start: "top 85%",
          once: true,
        },
      });

      // Function to animate a single slide
      const animateSlide = (slide: HTMLElement) => {
        // Ensure elements are visible before animating
        gsap.set(
          [
            slide.querySelector(".team-image-container"),
            slide.querySelector(".team-member-name"),
            slide.querySelector(".team-member-bio"),
          ],
          { autoAlpha: 1 }
        );

        gsap.from(slide.querySelector(".team-image-container"), {
          opacity: 0,
          x: -60,
          duration: 0.8,
        });
        gsap.from(slide.querySelector(".team-member-name"), {
          opacity: 0,
          x: 40,
          duration: 0.8,
          delay: 0.2,
        });
        gsap.from(slide.querySelector(".team-member-bio"), {
          opacity: 0,
          x: 40,
          duration: 0.8,
          delay: 0.4,
        });
      };

      // Set initial state for all non-active slides (hidden)
      gsap.set(
        ".swiper-slide:not(.swiper-slide-active) .team-image-container, .swiper-slide:not(.swiper-slide-active) .team-member-name, .swiper-slide:not(.swiper-slide-active) .team-member-bio",
        {
          autoAlpha: 0,
        }
      );

      // Animate the very first slide on load
      const firstActiveSlide = sectionRef.current?.querySelector(
        ".swiper-slide-active"
      );
      if (firstActiveSlide) {
        animateSlide(firstActiveSlide as HTMLElement);
      }
    }, sectionRef);

    // Cleanup function
    return () => ctx.revert();
  }, []);

  const onSlideChange = (swiper: SwiperCore) => {
    // Get all slides
    const slides = swiper.slides;
    // Get the active slide
    const activeSlide = slides[swiper.activeIndex];

    // Hide all elements in all slides first
    slides.forEach((slide) => {
      gsap.set(
        [
          slide.querySelector(".team-image-container"),
          slide.querySelector(".team-member-name"),
          slide.querySelector(".team-member-bio"),
        ],
        { autoAlpha: 0 }
      );
    });

    // Animate only the elements in the active slide
    gsap.to(activeSlide.querySelector(".team-image-container"), {
      autoAlpha: 1,
      x: 0,
      duration: 0.8,
    });
    gsap.fromTo(
      activeSlide.querySelector(".team-member-name"),
      { x: 40 },
      {
        autoAlpha: 1,
        x: 0,
        duration: 0.8,
        delay: 0.2,
      }
    );
    gsap.fromTo(
      activeSlide.querySelector(".team-member-bio"),
      { x: 40 },
      {
        autoAlpha: 1,
        x: 0,
        duration: 0.8,
        delay: 0.4,
      }
    );
  };

  return (
    <section ref={sectionRef} className="w-full bg-gray-50 py-16 px-4">
      <h2
        className="team-section-heading text-center text-primary text-[40px] sm:text-[44px] md:text-[46px] lg:text-[48px] leading-[40.5px] font-normal mb-12"
        style={{ fontFamily: "Grown Personal Use Only" }}
      >
        INTICEDE TEAM
      </h2>

      <div className="max-w-6xl mx-auto relative">
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop={true}
          slidesPerView={1}
          pagination={{ clickable: true, el: ".custom-team-pagination" }}
          onSlideChange={onSlideChange}
        >
          {teamMembers.map((member, index) => (
            <SwiperSlide key={index}>
              {/* Your original layout structure is preserved: flex-col on mobile, lg:flex-row on desktop */}
              <div className="flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-10">
                {/* FIX 1: Image is now much smaller on mobile (w-56) to save vertical space, scaling up to your original desktop sizes. */}
                <div className="group team-image-container relative w-56 sm:w-[360px] lg:w-[402px] max-w-full aspect-[402/489] shrink-0">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-all duration-300 team-image-effect"
                    onError={(e) => {
                      e.currentTarget.src = "";
                    }}
                  />
                </div>

                {/* FIX 2: Text is centered on mobile for balance, and left-aligned on desktop as you designed. */}
                <div className="max-w-xl text-center lg:text-left mt-4 lg:mt-0">
                  <h3
                    // FIX 3: Font sizes are now much smaller on mobile to fit, scaling up to your original desktop sizes.
                    className="team-member-name text-primary text-xl sm:text-[36px] lg:text-[39px] leading-snug lg:leading-[44.5px] mb-2 font-Gloock"
                  >
                    {member.name}
                  </h3>
                  <p
                    // FIX 4: Bio font size is significantly smaller on mobile (text-xs) with tighter line-height to ensure it fits.
                    className="team-member-bio text-xs sm:text-base lg:text-[20px] leading-normal sm:leading-relaxed lg:leading-[22.5px] text-black font-normal whitespace-pre-line font-Montserrat"
                  >
                    {member.bio}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="custom-team-pagination mt-8 flex justify-center gap-2"></div>

        <style jsx global>{`
          .custom-team-pagination .swiper-pagination-bullet {
            background-color: #999 !important;
            opacity: 1 !important;
            width: 10px;
            height: 10px;
            border-radius: 9999px;
            transition: background-color 0.3s ease;
          }
          .custom-team-pagination .swiper-pagination-bullet-active {
            background-color: #333 !important;
          }
          .team-image-effect {
            filter: grayscale(100%);
          }
          .group:hover .team-image-effect {
            filter: grayscale(0%);
          }
        `}</style>
      </div>
    </section>
  );
}

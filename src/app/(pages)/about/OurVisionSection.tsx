'use client';

import React, { useRef, useEffect } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';

import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register the GSAP ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const images = [
  '/assets/about-us/slide1.png',
  '/assets/about-us/slide2.png',
  '/assets/about-us/slide3.png',
  '/assets/about-us/slide1.png',
  '/assets/about-us/slide2.png',
  '/assets/about-us/slide3.png',
];

export default function OurVisionSection() {
  const sectionRef = useRef(null);
  const textContentRef = useRef(null);
  const sliderContainerRef = useRef(null);

  useEffect(() => {
    // Use GSAP Context for proper cleanup in React
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%', // Start animation when top of section hits 75% of viewport
          toggleActions: 'play none none none',
          once: true,
        },
      });

      // Animate the text content fading and sliding up
      tl.from(textContentRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power2.out',
      });

      // Animate the slider container fading and scaling in
      tl.from(
        sliderContainerRef.current,
        {
          scale: 0.95,
          opacity: 0,
          duration: 1,
          ease: 'power2.out',
        },
        '-=0.7' // Overlap with the previous animation for a smoother sequence
      );
    }, sectionRef);

    // Cleanup function
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-white text-center overflow-hidden">
      {/* Text Content */}
      <div
        ref={textContentRef}
        className="px-4 sm:px-6 lg:px-8 py-16 lg:py-24" // Responsive padding
      >
        <h2
          className="text-[35px] sm:text-[40px] md:text-[60px] leading-none text-primary w-full mx-auto font-Gloock mb-6"
          //style={{ fontFamily: 'Grown Personal Use Only' }}
        >
          While you dream it, we build it, End-to-end
          <br />
            solutions, done seamlessly
        </h2>
        <p className="mt-6 text-black text-[15px] sm:text-[16px] lg:text-lg max-w-3xl mx-auto leading-relaxed font-normal font-Montserrat">
          At Inticede, we believe every dream deserves quiet strength — skilled hands, sharp eyes, and seamless systems that transform ideas into reality. <br />
          We’re the force behind your brand, managing the complexities — from technical fittings to global sourcing — so you can focus on imagining freely, creating boldly, and building beautifully. <br />
          Because every vision deserves to rise—with clarity, confidence, and ease.
        </p>
      </div>

      {/* Swiper Slider */}
      <div
        ref={sliderContainerRef}
        className="pb-16 lg:pb-24" // Responsive padding
      >
        <Swiper
          modules={[Pagination, Navigation, Autoplay]}
          loop={true}
          centeredSlides={true}
          slidesPerView={1.5}
          spaceBetween={16} // Responsive gap
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
            el: '.custom-pagination',
          }}
          className="w-full"
        >
          {images.map((src, index) => (
            <SwiperSlide key={index}>
              <div className="relative w-full h-[400px] sm:h-[450px] md:h-[500px] overflow-hidden">
                <Image
                  src={src}
                  alt={`Slide ${index + 1}`}
                  layout="fill"
                  objectFit="cover"
                  className="grayscale"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Pagination Dots */}
        <div className="custom-pagination mt-8 flex justify-center gap-2"></div>
      </div>

      {/* Custom Styling for Swiper */}
      <style jsx global>{`
        .swiper-slide {
          transition: transform 0.5s ease-in-out, filter 0.5s ease-in-out;
          transform: scale(0.6);
          z-index: 1;
        }
        .swiper-slide-active {
          transform: scale(1);
          z-index: 10;
        }
        .swiper-slide .grayscale {
          transition: filter 0.5s ease-in-out;
          filter: grayscale(100%);
        }
        .swiper-slide-active .grayscale {
          filter: grayscale(0%);
        }
        .custom-pagination .swiper-pagination-bullet {
          width: 10px;
          height: 10px;
          background-color: #ccc;
          border-radius: 50%;
          opacity: 1;
        }
        .custom-pagination .swiper-pagination-bullet-active {
          background-color: white;
          border: 2px solid #1F3A93;
        }
      `}</style>
    </section>
  );
}
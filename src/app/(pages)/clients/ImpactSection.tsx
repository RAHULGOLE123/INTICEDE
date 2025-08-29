"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import Counter from "./Counter"; // Import the counter component
import "swiper/css";
import "swiper/css/autoplay";

const images = [
  "/assets/clients/crousal1.png",
  "/assets/clients/crousal2.png",
  "/assets/clients/crousal3.png",
  "/assets/clients/crousal4.png",
];

const ImpactSection = () => {
  return (
    // The main wrapper is centered on the screen.
    <div className="min-h-screen w-full bg-[#F6F6F6] flex items-center justify-start p-4">
      <section className="w-full flex flex-col md:flex-row items-center md:items-end justify-between gap-12 md:gap-8 md:pb-16 px-4 sm:px-6 lg:px-8">
        {/* Left Content - NO CHANGES MADE HERE */}
        <div className="w-full md:self-end max-w-2xl">
          <span className="inline-block bg-[#D9D9D9] text-black text-xs xs:text-sm font-semibold font-Montserrat py-1 px-3 rounded-full mb-4">
            Impact since 2016
          </span>
          <h2 className="text-primary text-3xl md:text-4xl lg:text-5xl font-Grown leading-tight mb-12">
            Our collaboration have launched products, shaped industries and sparked millions of conversations
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-10 font-Montserrat text-primary">
            
            <div className="flex flex-col items-start gap-2">
              <div className="w-2.5 h-2.5 bg-primary"></div>
              <p className="text-sm">We have helped over a hundred ideas take flight</p>
              <div className="text-4xl font-Grown text-primary">
                <Counter target={9} suffix="M+" />
              </div>
            </div>

            <div className="flex flex-col items-start gap-2">
              <div className="w-2.5 h-2.5 bg-primary"></div>
              <p className="text-sm">We have collaborated with brands around the world</p>
              <div className="text-4xl font-Grown text-primary">
                <Counter target={1000} suffix="+" />
              </div>
            </div>

            <div className="flex flex-col items-start gap-2">
              <div className="w-2.5 h-2.5 bg-primary"></div>
              <p className="text-sm">Every product build is a dream come true</p>
              <div className="text-4xl font-Grown text-primary">
                <Counter target={10} suffix="M+" />
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Swiper Image Slider */}
        {/* CHANGE #1: Made column width proportional instead of fixed on large screens. */}
        {/* This prevents layout jumps and ensures it scales smoothly. */}
        <div className="w-full max-w-lg mx-auto md:mx-0 md:w-1/2 lg:w-2/5">
          <Swiper
            modules={[Autoplay]}
            autoplay={{ delay: 3000, reverseDirection: false }}
            loop={true}
            className="w-full" // Removed lg:ml-50 as it's not a standard class
          >
            {images.map((src, index) => (
              <SwiperSlide key={index}>
                {/* CHANGE #2: Replaced fixed width and height with aspect ratio. */}
                {/* This is the key change for responsiveness. */}
                {/* The image container is now flexible but keeps its exact original shape. */}
                <div className="w-full relative overflow-hidden aspect-[471/600]">
                  <Image
                    src={src}
                    alt={`Client image ${index + 1}`}
                    fill
                    className="object-cover filter grayscale hover:grayscale-0 transition-all duration-300 ease-in-out"
                    quality={100}
                    sizes="(max-width: 768px) 100vw, 40vw"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <p className="text-xs font-bold text-black mt-4 text-center font-Montserrat">
            Mr. Rahul Sharma, Vice President Nyka at Inticede office
          </p>
        </div>
      </section>
    </div>
  );
};

export default ImpactSection;

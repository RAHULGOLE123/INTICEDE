"use client";

import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { Swiper as SwiperType } from "swiper/types";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/autoplay";
import Image from "next/image";

const models = [
  "/assets/events/events1.png",
  "/assets/events/events2.png",
  "/assets/events/events3.png",
  "/assets/events/events4.png",
  "/assets/events/events5.png",
  "/assets/events/events6.png",
  "/assets/events/events7.png",
  "/assets/events/events8.png",
];

const EventPageClient = () => {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleSlideChange = (swiper: SwiperType) => {
    setActiveIndex(swiper.realIndex);
  };

  const goToSlide = (index: number) => {
    if (swiperRef.current) {
      swiperRef.current.slideToLoop(index);
    }
  };

  return (
    <motion.div
      className="w-full bg-[#D3D2D0] py-10 flex flex-col items-center"
      onMouseEnter={() => {
        swiperRef.current?.autoplay?.stop();
      }}
      onMouseLeave={() => {
        swiperRef.current?.autoplay?.start();
      }}
    >
      {/* Full width container with scaled SVG shape */}
      <div className="w-full h-screen mx-auto relative flex items-center justify-center">
        <div
            className="relative w-full overflow-hidden bg-white "
            style={{
                WebkitMaskImage: "url('/assets/images/shapes/curved.png')",
                maskImage: "url('/assets/images/shapes/curved.png')",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskSize: "cover",
                maskSize: "cover",
                WebkitMaskPosition: "center",
                maskPosition: "center",
            }}
        >
            <div className="h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] xl:h-[800px]  w-full">
                <Swiper
                    onSwiper={(swiper) => {
                        swiperRef.current = swiper;
                    }}
                    onSlideChange={handleSlideChange}
                    modules={[Autoplay]}
                    loop={true}
                    centeredSlides={true}
                    slidesPerView={"auto"}
                    spaceBetween={10}
                    grabCursor={true}
                    speed={600}
                    autoplay={{
                        delay: 2000,
                        disableOnInteraction: false,
                    }}
                    className="h-full swiper"
                    breakpoints={{
                        320: {
                            slidesPerView: 1,
                            spaceBetween: 0,
                            centeredSlides: true,
                        },
                        768: {
                            slidesPerView: "auto",
                            spaceBetween: 5,
                            centeredSlides: true,
                        },
                    }}
                >
                    {models.map((src, i) => (
                        <SwiperSlide
                            key={i}
                            className="!w-full md:!w-[60%] !h-full flex items-center justify-center"
                        >
                            {({  }) => (
                                <div
                                   
                                >
                                    <Image
                                        src={src}
                                        alt={`model-${i}`}
                                        fill
                                        className={`object-cover`}
                                        style={{
                                            objectPosition: "bottom center",
                                        }}
                                        priority={i === 0}
                                    />
                                </div>
                            )}
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>

        {/* Navigation Dots */}
        <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 z-50">
          <div className="flex space-x-3">
            {models.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300  ${
                  activeIndex === index
                    ? "bg-primary shadow-lg scale-110"
                    : "bg-primary/50 hover:bg-white/70"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default EventPageClient;

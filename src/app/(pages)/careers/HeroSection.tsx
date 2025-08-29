"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { motion, useAnimation, useInView, Variants } from "framer-motion";
import { useEffect, useRef } from "react";


const IntimateApparel = [
  { image: "/assets/careers/carousel3.png" },
  { image: "/assets/careers/carousel4.png" },
  { image: "/assets/careers/carousel5.png" },
  { image: "/assets/careers/carousel6.png" },
  { image: "/assets/careers/carousel1.png" },
  { image: "/assets/careers/carousel2.png" },
  { image: "/assets/careers/carousel1.png" },
  { image: "/assets/careers/carousel2.png" },
];

export default function HeroSection() {
  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [isInView, controls]);

  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeInOut",
        when: "beforeChildren",
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeInOut",
      },
    },
  };

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={containerVariants}
      className="py-12 px-4 mt-[-20px] bg-white"
    >
      <div className="max-w-[1480px] mx-auto lg:mt-[-20px] lg:ml-8 text-start">
        <motion.p
          variants={itemVariants}
          className="text-sm font-Montserrat text-black mb-1"
        >
          Our workspace
        </motion.p>
        <motion.h2
          variants={itemVariants}
          className="text-3xl md:text-5xl lg:text-5xl font-Gloock text-primary mb-2 leading-11"
        >
          Inside Inticede.
        </motion.h2>
      </div>

      <motion.div
        variants={itemVariants}
        className="mt-12 relative max-w-full mx-auto lg:mt-20 overflow-hidden"
      >
        <Swiper
          modules={[Autoplay]}
          spaceBetween={9}
          slidesPerView={4}
          centeredSlides={true}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            360: { slidesPerView: 1.5, spaceBetween: 20 },
            768: { slidesPerView: 2.2, spaceBetween: 25 },
            1024: { slidesPerView: 4.5, spaceBetween: 20 },
          }}
        >
          {IntimateApparel.map((item, index) => (
            <SwiperSlide key={index}>
              <motion.div
                variants={itemVariants}
                className="overflow-hidden shadow-md group"
              >
                <div className="relative w-full h-90 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={`Careers ${index + 1}`}
                    fill
                    className="object-contains grayscale group-hover:grayscale-0 transition-all duration-300"
                    quality={100}
                  />
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.div>
    </motion.section>
  );
}

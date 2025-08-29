"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import Lenis from "lenis";

function useLenisAnimation() {
  useEffect(() => {
    const lenis = new Lenis({
      // Optional: customize settings here

      lerp: 0.1,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);
}

const HeroSection = () => {
  useLenisAnimation(); // Initialize Lenis animation here

  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-100px" });

  return (
    <section ref={ref} className="relative w-full bg-gray-50 pt-16 lg:mt-4">
      {/* Hero Image Container */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative w-full h-[60vw] min-h-[300px] max-h-[90vh] mx-auto overflow-hidden  "
      >
        <Image
          src="/assets/Home_image.png"
          alt="Intimate wear manufacturing"
          fill
         
          className="object-contains object-top w-full h-full"
          priority
        />

      
      </motion.div>

      {/* Content Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
        className="relative z-30 bg-white py-3 sm:py-6 md:py-10 lg:py-12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-6xl mx-auto">
            <h2 className="text-primary text-2xl mt-3 sm:text-3xl md:text-4xl lg:text-5xl lg:mt-10 font-light lg:leading-11 mb-6 sm:mb-8 md:mb-10 font-Gloock">
              We help clothing brands around the world bring quality products to
              life
            </h2>
            <p className="text-grey-700 text-base mt-[-15] sm:text-lg md:text-xl lg:text-1xl lg:mt-[-32] font-Montserrat leading-relaxed max-w-3xl mx-auto text-black">
              With over a decade of experience, Inticede is a one stop solution to all your worries
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;

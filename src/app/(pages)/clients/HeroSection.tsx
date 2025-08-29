'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const HeroSection = () => {
  return (
    // The main container is set to the full height of the screen.
    <div className="relative w-full h-screen overflow-hidden ">
      {/* The background image is set to fill the entire container with proper object positioning for mobile */}
      <Image
        src="/assets/clients-section1.png"
        alt="Background"
        fill
        className="object-cover object-center" // Added object-center for better positioning
        priority
        sizes="100vw" // Added sizes for better responsive loading
      />

      {/* Content overlay with improved responsive positioning and spacing */}
      <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-6 md:p-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          // Enhanced responsive width, padding, and max-width constraints
          className="bg-[#D9D9D9]/70 w-full max-w-xs sm:max-w-md md:max-w-2xl lg:max-w-3xl xl:max-w-4xl px-4 py-6 sm:px-6 sm:py-8 md:px-8 md:py-10 lg:px-12 lg:py-12 rounded-lg text-center"
        >
          {/* The heading with improved responsive typography and line spacing */}
          <h1 
            className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-medium text-primary leading-tight sm:leading-tight md:leading-snug lg:leading-snug font-Gloock"
          >
            Trusted by Industry Leaders, 
            {/* Responsive line break - hidden on extra small screens, visible from small screens up */}
            <br className="hidden sm:block" />
            Built for Scalable Growth
          </h1>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection;

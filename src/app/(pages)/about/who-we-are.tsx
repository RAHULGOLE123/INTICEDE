'use client';

import Image from 'next/image';
import React from 'react';
import { motion } from 'framer-motion';

// This is the complete, responsive component for the "Who We Are" section.
export default function WhoWeArePage() {
  return (
    // SECTION: Uses flexbox for layout and responsive padding/gaps for all screen sizes.
    // KEY CHANGE: Changed 'justify-center' to 'justify-between'.
    // This pushes the image collage to the far left and the text to the far right,
    // creating more space between them and positioning the images as requested.
    <section className="min-h-screen w-full flex flex-col lg:flex-row justify-between items-center gap-12 lg:gap-16 bg-white overflow-hidden px-6 py-20 sm:px-12 lg:p-16">
      
      {/* LEFT: IMAGE COLLAGE */}
      {/* The main container is sized responsively. `aspect-ratio` maintains its shape. */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="relative w-full max-w-sm sm:max-w-md lg:max-w-lg lg:w-2/5 aspect-[3/4] max-h-[80vh]"
      >
        {/* Background Image: Uses next/image `fill` prop within a sized parent for true responsiveness. */}
        <div className="absolute top-0 left-0 w-[80%] h-auto aspect-[448/656] z-10">
          <Image
            src="/assets/about-us/W1.jpg"
            alt="Main Visual"
            fill
            sizes="(max-width: 1024px) 80vw, 33vw"
            className="object-cover grayscale"
          />
        </div>

        {/* Foreground Image: Also uses `fill` for responsiveness. The hover effect is applied directly. */}
        <div className="absolute z-20 w-[40%] h-auto aspect-[211/317] top-[55%] left-[50%]">
          <Image
            src="/assets/about-us/W2.jpg"
            alt="Overlay Visual"
            fill
            sizes="(max-width: 1024px) 40vw, 15vw"
            // The hover effect is applied directly to this image as intended.
            className="object-cover grayscale hover:grayscale-0 transition-all duration-300 cursor-pointer"
          />
        </div>
      </motion.div>

      {/* RIGHT: TEXT CONTENT */}
      {/* Text container has a max-width on large screens for better readability. */}
      <div className="w-full lg:w-3/5 text-center lg:text-left text-black lg:max-w-full">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
          // Font sizes are scaled for different breakpoints using responsive variants.
          className="text-[34px] sm:text-[42px] lg:text-[52px] leading-tight font-normal mb-6 text-primary"
          style={{ fontFamily: 'Grown Personal Use Only' }}
        >
          Who we are?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.6 }}
          // Font sizes are now responsive using standard Tailwind classes.
          className="text-base sm:text-lg leading-relaxed font-normal text-black"
          style={{ fontFamily: 'Montserrat Alternates' }}
        >
          Inticede is a one-stop global sourcing and design house founded with the vision to elevate intimate wear brands from India and beyond. With over 20 years of experience, we offer complete solutions—from sourcing premium raw materials to delivering high-quality finished products tailored to your brand’s DNA. Backed by a strong global supplier network and deep technical know-how, we support every stage of the product lifecycle. Whether you’re developing lingerie, loungewear, shapewear, or athleisure, our team ensures precision in fit, function, and finish. Our design-led approach, combined with a commitment to ethical sourcing and innovation, positions us as a trusted partner for brands seeking excellence, efficiency, and scalability. At Inticede, we don’t just deliver products—we help shape better brands.
        </motion.p>
      </div>
    </section>
  );
}
"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const garmentItems = [
  {
    id: 1,
    title: "Intimate wear",
    src: "/assets/home/Athleisure-wear6.png",
    style: "w-[230px] h-[230px]",
  },
  {
    id: 2,
    title: "Menswear",
    src: "/assets/home/Shapewear5.png",
    style: "w-[230px] h-[230px]",
  },
  {
    id: 3,
    title: "Loungewear",
    src: "/assets/home/Thermal-Wear4.png",
    style: "w-[230px] h-[230px]",
  },
  {
    id: 4,
    title: "Thermal Wear",
    src: "/assets/home/Loungewear3.png",
    style: "w-[230px] h-[230px]",
  },
  {
    id: 5,
    title: "Shapewear",
    src: "/assets/home/Menswear2.png",
    style: "w-[230px] h-[230px]",
  },
  {
    id: 6,
    title: "Athleisure wear",
    src: "/assets/home/Intimate-wear1.png",
    style: "w-[230px] h-[230px]",
  },
];

const FinishedGarmentsSection = () => {
  return (
    <section className="w-full bg-white py-12 sm:py-16 md:py-20 lg:py-24 text-center">
      {/* Title */}
      <motion.div
        className="mb-8 sm:mb-10 md:mb-12 px-4 sm:px-6"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <p className="text-base sm:text-lg font-Montserrat text-black mb-1">Explore</p>
        <h2 className="text-primary text-xl sm:text-3xl md:text-4xl lg:text-5xl mb-3 sm:mb-4 lg:leading-12 font-Gloock">
          A curated range of finished garments for<br className="hidden sm:block"/>
          comfort, function, and modern style
        </h2>
        <p className="text-black text-sm sm:text-base md:text-lg max-w-3xl mx-auto font-Montserrat">
          Discover our diverse collection of finished products, thoughtfully crafted to suit every need.
        </p>
      </motion.div>

      {/* Image Grid */}
      <div className="flex flex-col items-center px-4 sm:px-6">
        {/* First row with 4 items - shows as 2 columns on mobile */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mb-4 sm:mb-6">
          {garmentItems.slice(0, 4).map((item, index) => (
            <motion.div
              key={item.id}
              className="flex flex-col items-center group"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div
                className={`relative grayscale group-hover:grayscale-0 overflow-hidden transition-all duration-300 ease-in-out w-[190px] h-[190px] sm:w-[180px] sm:h-[180px] md:w-[200px] md:h-[200px] lg:w-[230px] lg:h-[230px]`}
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300 ease-in-out"
                />
              </div>
              <p className="mt-2 text-primary text-sm sm:text-base md:text-lg font-Grown">{item.title}</p>
            </motion.div>
          ))}
        </div>

        {/* Second row with 2 centered items */}
        <div className="grid grid-cols-2 sm:flex sm:justify-center gap-4 sm:gap-6 md:gap-8">
          {garmentItems.slice(4).map((item, index) => (
            <motion.div
              key={item.id}
              className="flex flex-col items-center group"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: (index + 4) * 0.1 }}
              viewport={{ once: true }}
            >
              <div
                className={`relative grayscale group-hover:grayscale-0 overflow-hidden transition-all duration-300 ease-in-out w-[190px] h-[190px] sm:w-[180px] sm:h-[180px] md:w-[200px] md:h-[200px] lg:w-[230px] lg:h-[230px]`}
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300 ease-in-out"
                />
              </div>
              <p className="mt-2 text-primary text-sm sm:text-base md:text-lg font-Grown">{item.title}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Button */}
      <motion.div
        className="mt-8 sm:mt-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        viewport={{ once: true }}
      >
        <button className="bg-gray-200 text-black px-4 py-2 text-sm sm:text-base rounded-2xl font-Montserrat hover:bg-gray-300 transition">
          Learn more
        </button>
      </motion.div>
    </section>
  );
};

export default FinishedGarmentsSection;

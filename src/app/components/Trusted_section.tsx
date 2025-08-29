"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const TrustedSection = () => {
  const [textRef, textInView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });

  const [imageRef, imageInView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });

  return (
    <section className="w-full bg-white py-4 sm:py-8 md:py-12 mt-[-25] overflow-hidden">
      <div className="max-w-full px-4 sm:px-6 lg:px-8 xl:px-9">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
          <motion.div
            ref={textRef}
            initial={{ y: 50, opacity: 0 }}
            animate={{
              y: textInView ? 0 : 50,
              opacity: textInView ? 1 : 0,
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col justify-end h-full"
          >
            <div className="mb-4 sm:mb-6 md:mb-10">
              <h2 className="text-3xl sm:text-3xl md:text-4xl lg:text-5xl text-primary mb-4 font-Gloock">
                Trusted by
              </h2>
              <motion.p
                initial={{ y: 30, opacity: 0 }}
                animate={{
                  y: textInView ? 0 : 30,
                  opacity: textInView ? 1 : 0,
                }}
                transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                className="text-black max-w-2xl text-base sm:text-lg leading-relaxed font-Montserrat"
              >
                We&quot;re proud to be trusted by industry leaders like amante,
                Nykaa, Jockey, Zivame, and Enamor. These collaborations reflect
                our commitment to quality, reliability, and long-term
                partnerships in the intimate apparel space.
              </motion.p>
            </div>
          </motion.div>

          <motion.div
            ref={imageRef}
            initial={{ y: 50, opacity: 0 }}
            animate={{
              y: imageInView ? 0 : 50,
              opacity: imageInView ? 1 : 0,
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row mt-4 lg:mt-[-65] gap-4 justify-center"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{
                y: imageInView ? 0 : 40,
                opacity: imageInView ? 1 : 0,
              }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              className="relative grayscale border-2 mt-[-25] overflow-hidden transition-all duration-300 hover:grayscale-0 hover:scale-105 w-full sm:w-[180px] md:w-[220px] lg:w-[280px] xl:w-[368px] h-[550px] sm:h-[400px] md:h-[500px] lg:h-[550px] xl:h-[619px]"
            >
              <Image
                src="/assets/home/Trusted_section1.png"
                alt="Jockey Store"
                fill
                className="object-contains"
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
            </motion.div>

            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{
                y: imageInView ? 0 : 40,
                opacity: imageInView ? 1 : 0,
              }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="relative grayscale border-2 overflow-hidden transition-all duration-300 hover:grayscale-0 hover:scale-105 w-full sm:w-[180px] md:w-[220px] lg:w-[280px] xl:w-[369px] h-[550px] sm:h-[400px] md:h-[500px] lg:h-[550px] xl:h-[619px]"
            >
              <Image
                src="/assets/home/Trusted_section2.png"
                alt="Nykaa Display"
                fill
                className="object-contains"
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TrustedSection;

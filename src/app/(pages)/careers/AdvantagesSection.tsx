"use client";
import { useState } from "react";
import { motion, useAnimation, useInView, Variants } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef } from "react";

interface Advantage {
  title: string;
  description: string;
  icon: string;
}

const advantages: Advantage[] = [
  {
    title: "Creative culture",
    description: "We foster an environment where fresh thinking thrives. At Inticede, every voice is valued, and your ideas shape real products.",
    icon: "/assets/careers/Creative-culture.png",
  },
  {
    title: "Room to Grow",
    description: "We're a growing company, and we want you to grow with us. From mentorship to responsibility, we support your career trajectory.",
    icon: "/assets/careers/Room-Grow.png",
  },
  {
    title: "Global Exposure",
    description: "Collaborate with international brands and suppliers across India and Asia. Learn, adapt, and make your mark on a global stage.",
    icon: "/assets/careers/Global-Exposure.png",
  },
  {
    title: "Purpose-Driven Work",
    description: "We care about people, product, and planet. Join a team committed to ethical sourcing, sustainable solutions, and conscious fashion.",
    icon: "/assets/careers/Purpose-Driven-Work.png",
  },
];

export default function AdvantagesSection() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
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
      className="bg-white py-2 px-4 sm:px-6 md:px-8 lg:px-16 lg:mt-[-30px]"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div 
          variants={itemVariants}
          className="mb-12 xl:ml-[-40px] lg:ml-[-20px]"
        >
          <p className="text-xs sm:text-sm font-Montserrat text-[#484948] mb-1">
            Our advantages
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-Gloock text-primary">
            Why work with us?
          </h2>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 xl:gap-[100px] lg:gap-[75px] mb-12"
        >
          {advantages.map((item, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              onMouseEnter={() => setHoveredCard(i)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`relative w-full max-w-[300px] xl:w-80 lg:w-85 mx-auto sm:max-w-none sm:w-auto h-[220px] sm:h-[240px] lg:ml-[-30px] xl:ml-[-40px] p-6 flex flex-col items-center justify-center text-center rounded-3xl transition-all duration-300 ${
                hoveredCard === i ? "bg-primary" : "bg-theam-glass-gray"
              }`}
            >
              <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-18 md:h-18 mb-4 relative">
                <Image
                  src={item.icon}
                  alt={item.title}
                  width={64}
                  height={64}
                  className={`object-contain transition-all duration-300 ${
                    hoveredCard === i ? "brightness-0 invert" : ""
                  }`}
                />
              </div>
              <h3
                className={`text-lg sm:text-xl font-bold font-Gloock mb-2 transition-colors duration-300 ${
                  hoveredCard === i ? "text-white" : "text-primary"
                }`}
              >
                {item.title}
              </h3>
              <p
                className={`text-xs sm:text-sm font-Montserrat font-medium transition-colors duration-300 ${
                  hoveredCard === i ? "text-white" : "text-black"
                }`}
              >
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
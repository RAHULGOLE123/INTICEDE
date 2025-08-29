"use client";

import React from "react";
import Image from "next/image";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

const ContactSection = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  React.useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  const variants = {
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const,
      },
    },
    hidden: {
      y: 50,
      opacity: 0,
    },
  };

  return (
    <section
      ref={ref}
      className="flex flex-col lg:mt-15 lg:flex-row w-full min-h-screen font-sans overflow-x-hidden"
    >
      {/* Left Side */}
      <motion.div
        className="w-full lg:w-1/2 bg-white p-6 md:p-8 lg:ml-10 flex flex-col justify-center order-2 lg:order-1"
        initial="hidden"
        animate={controls}                                              
        variants={variants}
      >
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-Gloock text-primary mb-4 md:mb-6">Contact us</h1>
        <p className="text-sm md:text-base text-primary font-Montserrat mb-4 md:mb-6 max-w-md">
          Whether you have a question about our products, need a custom solution, or want to collaborate—we&apos;d love to hear from you.
          Fill out the form below or reach out directly, and a member of our team will get back to you shortly.
        </p>
        <div className="text-sm md:text-base mt-6 md:mt-10 text-primary font-Montserrat leading-snug space-y-1 md:space-y-2">
          <p>Mumbai, India</p>
          <p>INTICEDE BSD PVT. LTD.</p>
          <p>Unit D-139, Anphill Warehousing Complex,</p>
          <p>V.I.T. College Road, Wadala East,</p>
          <p>Mumbai - 400037, INDIA.</p>
          <p>
            T:{" "}
            <a href="tel:+912266922222" className="hover:underline">
              +91-22-66922222
            </a>
          </p>
          <p>
            E:{" "}
            <a href="mailto:contact@inticede.com" className="hover:underline">
              contact@inticede.com
            </a>
          </p>
        </div>
      </motion.div>

      {/* Right Side - Form with Background Image */}
      <div className="w-full lg:w-1/2 lg:ml-137 relative min-h-[500px] lg:h-168 order-1 lg:order-2">
        {/* Background Image Container */}
        <motion.div
          className="absolute inset-0 w-full h-full overflow-hidden"
          initial="hidden"
          animate={controls}
          variants={variants}
        >
          <div className="relative w-full h-full">
            <Image
              src="/assets/connect-us.png"
              alt="Contact us background"
              fill
              className="object-cover lg:object-contain object-center"
              quality={100}
              priority
            />
          </div>
        </motion.div>

        {/* Form Container - Mobile */}
        <motion.div
          className="lg:hidden absolute bottom-0 left-0 right-0 w-full px-4 pb-6 transform translate-y-0"
          initial={{ y: 50, opacity: 0 }}
          animate={controls}
          variants={variants}
        >
          <div className="bg-[#d9d9d9]/90 p-6 shadow-xl backdrop-blur-md rounded-t-2xl w-full">
            <div className="space-y-4">
              <h2 className="text-3xl font-Gloock pb-3 text-primary text-center">Send a message</h2>
              
              <div className="grid grid-cols-1 gap-4">
                {/* Name */}
                <div>
                  <label className="block text-sm font-Montserrat text-primary">Name</label>
                  <input
                    type="text"
                    placeholder="First name"
                    className="mt-1 w-full px-4 py-2 font-Montserrat rounded-full bg-gray text-white text-sm placeholder-white outline-none placeholder:text-xs"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-Montserrat text-primary">Email</label>
                  <input
                    type="email"
                    placeholder="Your email"
                    className="mt-1 w-full px-4 py-2 font-Montserrat rounded-full  text-white text-sm placeholder-white outline-none placeholder:text-xs"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-Montserrat text-primary">Subject</label>
                  <input
                    type="text"
                    placeholder="Subject"
                    className="mt-1 w-full px-4 py-2 font-Montserrat rounded-full text-white text-sm placeholder-white outline-none placeholder:text-xs"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-Montserrat text-primary">Message</label>
                  <textarea
                    placeholder="Type your message"
                    rows={3}
                    className="mt-1 w-full px-4 py-2 rounded-lg font-Montserrat text-white text-sm placeholder-white outline-none placeholder:text-xs"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Form Container - Desktop */}
        <motion.div
          className="hidden lg:block absolute top-0 left-[-45px] mt-[35px] w-[95%] ml-[-140px]"
          initial={{ y: 50, opacity: 0 }}
          animate={controls}
          variants={variants}
        >
          <div className="bg-[#d9d9d9]/60 p-8 md:p-12 shadow-lg backdrop-blur-md w-full">
            <div className="space-y-5 md:space-y-6 ml-[-35px]">
              <h2 className="text-2xl md:text-3xl font-Grown pb-3 md:pb-4 text-primary">Send a message</h2>

              {/* Name */}
              <div>
                <label className="block text-sm font-Montserrat text-primary">Name</label>
                <input
                  type="text"
                  placeholder="First name"
                  className="mt-1 w-35 px-4 py-1 md:py-0.5 font-Montserrat rounded-full bg-secondary text-white text-sm placeholder-white outline-none placeholder:text-xs"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-Montserrat text-primary">Email</label>
                <input
                  type="email"
                  placeholder="Your email"
                  className="mt-1 w-35 px-4 py-1 md:py-0.5 font-Montserrat rounded-full bg-secondary text-white text-sm placeholder-white outline-none placeholder:text-xs"
                />
              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm font-Montserrat text-primary">Subject</label>
                <input
                  type="text"
                  placeholder="Subject"
                  className="mt-1 w-35 px-4 py-1 md:py-0.5 font-Montserrat rounded-full bg-secondary text-white text-sm placeholder-white outline-none placeholder:text-xs"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-Montserrat text-primary">Message</label>
                <textarea
                  placeholder="Type your message"
                  rows={3}
                  className="mt-1 w-full px-4 py-2 md:py-2 rounded font-Montserrat bg-secondary text-white text-sm placeholder-white outline-none placeholder:text-xs"
                />
              </div>
              <div className="w-full flex justify-center mt-4 md:mt-5 lg:mt-6">
                <button
                  type="submit"
                  className="relative overflow-hidden bg-black text-white font-Montserrat font-semibold text-sm md:text-base px-6 md:px-8 py-1.5 md:py-2 rounded-full transition-all duration-300 shadow hover:shadow-md transform hover:-translate-y-0.5"
                >
                  <span className="relative z-10">Submit</span>
                  <span className="absolute inset-0 bg-gradient-to-r from-secondary to-secondary opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-full"></span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;

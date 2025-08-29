"use client";
import Image from "next/image";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";

export default function ContactForm() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const [headingRef, headingInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [contentRef, contentInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="w-full min-h-screen bg-white flex flex-col items-center px-4 md:px-8 lg:px-20 py-20 gap-10">
      {/* Heading */}
      <motion.div
        ref={headingRef}
        initial="hidden"
        animate={headingInView ? "visible" : "hidden"}
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
        }}
        className="text-center"
      >
        <h2 className="text-[32px] md:text-4xl lg:text-5xl lg:mt-5 text-primary font-Gloock leading-11">
          Discover Career Opportunities in <br /> Intimate Apparel
        </h2>
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-7 bg-theam-glass-gray text-black text-sm px-4 py-1 font-Montserrat rounded-full"
        >
          Join us today
        </motion.button>
      </motion.div>

      {/* Content */}
      <motion.div
        ref={contentRef}
        initial="hidden"
        animate={contentInView ? "show" : "hidden"}
        variants={container}
        className="flex flex-col lg:flex-row-reverse gap-10 w-full max-w-[1400px] lg:ml-0"
      >
        {/* Image */}
        <motion.div
          variants={item}
          className="order-1 lg:order-2 w-full lg:w-1/2 flex justify-center"
        >
          <div className="group relative w-full max-w-full h-[350px] md:h-[450px] lg:h-[630px] xl:h-[650px] xl:ml-[-230px] overflow-hidden">
            <Image
              src="/assets/careers/careers.png"
              alt="Office Interior"
              fill
              className="object-contain w-full h-full grayscale transition-all duration-100 group-hover:grayscale-0"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
        </motion.div>

        {/* Form */}
        <motion.form
          variants={container}
          className="order-2 lg:order-1 w-full lg:w-1/2 bg-theam-glass-gray rounded-4xl p-6 md:p-5 xl:my-5 lg:space-y-3"
        >
          <motion.div
            variants={container}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 font-Montserrat"
          >
            {/* Name */}
            <motion.div variants={item}>
              <label className="block text-primary text-lg mb-1">Name</label>
              <input
                type="text"
                placeholder="Type your name"
                className="w-full px-4 py-2 rounded-2xl bg-theam-gray text-white placeholder-white border border-white focus:border-white focus:outline-none focus:ring-0"
              />
            </motion.div>

            {/* Contact number */}
            <motion.div variants={item}>
              <label className="block text-primary text-lg mb-1">Contact number</label>
              <input
                type="text"
                placeholder="Type your Ph.no"
                className="w-full px-4 py-2 rounded-2xl bg-theam-gray text-white placeholder-white border border-white focus:border-white focus:outline-none focus:ring-0"
              />
            </motion.div>

            {/* Email */}
            <motion.div variants={item}>
              <label className="block text-primary text-lg mb-1">Email</label>
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-4 py-2 rounded-2xl bg-theam-gray text-white placeholder-white border border-white focus:border-white focus:outline-none focus:ring-0"
              />
            </motion.div>

            {/* Position */}
            <motion.div variants={item}>
              <label className="block text-primary text-lg mb-1">Position</label>
              <input
                type="text"
                placeholder="Your area of expertise"
                className="w-full px-4 py-2 rounded-2xl bg-theam-gray text-white placeholder-white border border-white focus:border-white focus:outline-none focus:ring-0"
              />
            </motion.div>

            {/* LinkedIn profile */}
            <motion.div variants={item}>
              <label className="block text-primary text-lg mb-1">LinkedIn profile</label>
              <input
                type="url"
                placeholder="Link"
                className="w-full px-4 py-2 rounded-2xl bg-theam-gray text-white placeholder-white border border-white focus:border-white focus:outline-none focus:ring-0"
              />
            </motion.div>

            {/* Photograph */}
            <motion.div variants={item}>
              <label className="block text-primary text-lg mb-1">Photograph</label>
              <input
                type="file"
                placeholder="Your passport size photo"
                className="w-full px-4 py-2 rounded-2xl bg-theam-gray text-white placeholder-white border border-white focus:border-white focus:outline-none focus:ring-0"
              />
            </motion.div>

            {/* Why should we hire you */}
            <motion.div variants={item} className="md:col-span-1">
              <label className="block text-primary text-lg mb-1">Why should we hire you?</label>
              <textarea
                placeholder="IN 300 words"
                rows={5}
                className="w-full px-3 py-8 rounded-lg bg-theam-gray text-white placeholder-white resize-none border border-white focus:border-white focus:outline-none focus:ring-0"
              />
            </motion.div>

            {/* Resume */}
            <motion.div variants={item} className="md:col-span-1">
              <label className="block text-primary text-lg mb-1">Resume</label>
              <label className="w-full min-h-[180px] p-4 rounded-lg bg-theam-gray text-white flex flex-col items-center justify-center cursor-pointer border border-white focus:border-white focus:outline-none focus:ring-0">
                <span className="text-lg mb-2">Attach your resume</span>
                <input type="file" accept="application/pdf" className="hidden" />
              </label>
            </motion.div>
          </motion.div>

          {/* Submit button */}
          <motion.div variants={item} className="flex justify-start mt-3">
            <button
              type="submit"
              className="bg-theam-gray text-white text-lg font-Montserrat px-4 py-1 rounded-full border border-white focus:border-white focus:outline-none focus:ring-0 hover:bg-black hover:text-white cursor-pointer"
            >
              Submit
            </button>
          </motion.div>
        </motion.form>
      </motion.div>
    </section>
  );
}

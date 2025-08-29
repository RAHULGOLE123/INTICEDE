"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";

const Footer = () => {
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);

  return (
    <footer className="bg-white text-[#111] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-10 md:py-14 overflow-hidden">
      <div className="max-w-screen-xl px-auto">
        {/* Mobile logo and button - Centered */}
        <div className="md:hidden flex flex-col items-center mb-8 space-y-4">
          <Image
            src="/assets/inticedelogo.png"
            alt="Logo"
            width={120}
            height={36}
            className="h-11"
            priority
          />
          <Link
            href="/contact"
            className="px-5 py-2.5 bg-black text-white rounded-md text-sm font-medium hover:bg-primary-dark transition-colors"
          >
            Connect with Us
          </Link>
        </div>

        {/* Grid Content */}
        <div className="flex flex-wrap gap-8 items-start justify-around md:justify-between">
          {/* Logo column for desktop */}
          <div className="hidden md:block space-y-4">
            <Image
              src="/assets/inticedelogo.png"
              alt="Logo"
              width={200}
              height={100}
              priority
            />
            <Link
              href="/connect"
              className="inline-block px-6 py-2.5 bg-black text-white rounded-md text-sm font-medium hover:bg-primary-dark transition-colors"
            >
              Connect with Us
            </Link>
          </div>

          {/* Information Links */}
          <div>
            <p className="font-semibold text-base md:text-lg font-Gloock mb-3">
              Information
            </p>
            <ul className="space-y-2 font-medium md:font-bold font-Montserrat text-primary">
              {[
                { name: "Home", href: "/" },
                { name: "About Us", href: "/about" },
                { name: "Services", href: "/services" },
                { name: "Products", href: "/products" },
                { name: "Clients", href: "/clients" },
              ].map((item, i) => (
                <motion.li
                  key={i}
                  onHoverStart={() => setHoveredItem(i)}
                  onHoverEnd={() => setHoveredItem(null)}
                  className="relative"
                >
                  <Link
                    href={item.href}
                    className="relative inline-block text-sm md:text-base"
                  >
                    <motion.span
                      animate={{ y: hoveredItem === i ? -2 : 0 }}
                      transition={{ duration: 0.2, ease: "easeInOut" }}
                    >
                      {item.name}
                      {hoveredItem === i && (
                        <motion.span
                          className="absolute bottom-[-2px] md:bottom-[-3px] left-0 h-[1px] md:h-[2px] bg-[#1F3A93]"
                          initial={{ width: 0, originX: 0 }}
                          animate={{ width: "100%" }}
                          exit={{ width: 0, originX: 1 }}
                          transition={{ duration: 0.2, ease: "easeInOut" }}
                        />
                      )}
                    </motion.span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <p className="font-semibold text-base md:text-lg font-Gloock mb-3">
              Our Services
            </p>
            <ul className="space-y-2 font-medium md:font-bold font-Montserrat text-primary">
              {[
                { name: "Network", href: "/network" },
                { name: "Events", href: "/events" },
                { name: "Connect", href: "/connect" },
                { name: "Careers", href: "/careers" },
              ].map((item, i) => (
                <motion.li
                  key={i}
                  className="relative"
                  onHoverStart={() => setHoveredItem(i + 5)}
                  onHoverEnd={() => setHoveredItem(null)}
                >
                  <Link
                    href={item.href}
                    className="relative inline-block text-sm md:text-base"
                  >
                    <motion.span
                      animate={{
                        y: hoveredItem === i + 5 ? -2 : 0,
                      }}
                      transition={{ duration: 0.2, ease: "easeInOut" }}
                    >
                      {item.name}
                      {hoveredItem === i + 5 && (
                        <motion.span
                          className="absolute bottom-[-2px] md:bottom-[-3px] left-0 h-[1px] md:h-[2px] bg-[#1F3A93]"
                          initial={{ width: 0, originX: 0 }}
                          animate={{ width: "100%" }}
                          exit={{ width: 0, originX: 1 }}
                          transition={{ duration: 0.2, ease: "easeInOut" }}
                        />
                      )}
                    </motion.span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Contact Us + Social Icons */}
          <div className="col-span-2 sm:col-span-3 md:col-span-1 space-y-4">
            <div>
              <p className="font-semibold text-base md:text-lg font-Gloock mb-3">
                Contact Us
              </p>
              <ul className="space-y-2 text-gray-700">
                {/* Phone */}
                <motion.li
                  className="flex items-start md:items-center relative"
                  onHoverStart={() => setHoveredItem(10)}
                  onHoverEnd={() => setHoveredItem(null)}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    className="w-4 h-4 mt-0.5 md:mt-0 mr-2 text-black"
                  >
                    <path
                      fillRule="evenodd"
                      d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <Link
                    href="tel:+917506399935"
                    className="text-sm md:text-base text-black"
                  >
                    <motion.span
                      animate={{ y: hoveredItem === 10 ? -2 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      +91 7506399935
                    </motion.span>
                  </Link>
                </motion.li>

                {/* Email */}
                <motion.li
                  className="flex items-start md:items-center relative"
                  onHoverStart={() => setHoveredItem(11)}
                  onHoverEnd={() => setHoveredItem(null)}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    className="w-4 h-4 mt-0.5 md:mt-0 mr-2 text-black"
                  >
                    <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
                    <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
                  </svg>
                  <Link
                    href="mailto:shahrukh@peppermint.co.in"
                    className="text-sm md:text-base text-black"
                  >
                    <motion.span
                      animate={{ y: hoveredItem === 11 ? -2 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      shahrukh@peppermint.co.in
                    </motion.span>
                  </Link>
                </motion.li>
              </ul>
            </div>

            {/* Social Icons */}
            <div className="flex space-x-4 pt-2 md:pt-4">
              {[
                {
                  href: "https://www.facebook.com/inticede",
                  src: "/assets/facebook.png",
                  alt: "Facebook",
                },
                {
                  href: "https://www.linkedin.com/company/inticede/posts/?feedView=all",
                  src: "/assets/Linkdin.png",
                  alt: "LinkedIn",
                },
                {
                  href: "https://www.instagram.com/inticedebsd?utm_source=ig_web_button_share_sheet&igsh=ZWluN2ZnNm44dWd0",
                  src: "/assets/insta.png",
                  alt: "Instagram",
                },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-gray-100 rounded-full hover:scale-110 transition-all"
                >
                  <Image
                    src={social.src}
                    alt={social.alt}
                    width={24}
                    height={24}
                    className="w-5 h-5 md:w-6 md:h-6 filter grayscale hover:grayscale-0"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-gray-200 text-center text-black text-xs md:text-sm">
        © {new Date().getFullYear()} Peppermint. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;

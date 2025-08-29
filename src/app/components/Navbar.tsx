"use client";
import React, { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNavbarVisible, setIsNavbarVisible] = useState(true);
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);

  const lastScrollY = useRef(0);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const leftNavItems = [
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Products", href: "/products" },
    { name: "Clients", href: "/clients" },
  ];

  const rightNavItems = [
    { name: "Network", href: "/network" },
    { name: "Events", href: "/events" },
    { name: "Connect", href: "/connect" },
    { name: "Careers", href: "/careers" },
  ];

  const allNavItems = [...leftNavItems, ...rightNavItems];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY.current && currentScrollY > 80) {
        // Scrolling down
        setIsNavbarVisible(false);
      } else {
        // Scrolling up
        setIsNavbarVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <motion.nav
      initial={{ y: 0 }}
      animate={{ y: isNavbarVisible ? 0 : -100 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed top-0 left-0 w-full z-50 bg-white"
    >
      <div className="w-full max-w-[1580px] mx-auto">
        <div className="hidden lg:flex items-center justify-between h-16 lg:h-20 px-4 sm:px-6 lg:px-8">
          {/* Logo - Center */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center justify-center">
              <Image
                src="/assets/logo.webp"
                alt="Inticede Logo"
                width={174}
                height={70}
                className="w-auto h-[50px] lg:h-[60px]"
                priority
              />
            </Link>
          </div>

          {/* Left Navigation */}
          <div className="flex items-center space-x-6 xl:space-x-12">
            {leftNavItems.map((item, i) => (
              <motion.div
                key={item.name}
                className="relative inline-flex lg:mt-5"
                onHoverStart={() => setHoveredItem(i)}
                onHoverEnd={() => setHoveredItem(null)}
              >
                <motion.a
                  href={item.href}
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="text-primary px-2 sm:px-3 py-0 text-sm sm:text-base  whitespace-nowrap font-Montserrat relative"
                >
                  <motion.span
                    className="relative inline-block"
                    animate={{
                      y: hoveredItem === i ? -2 : 0,
                    }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    {item.name}
                    {hoveredItem === i && (
                      <motion.span
                        className="absolute bottom-[-4px] left-0 h-[2px] bg-primary"
                        initial={{ width: 0, originX: 0 }}
                        animate={{ width: "100%" }}
                        exit={{ width: 0, originX: 1 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        style={{
                          willChange: "transform",
                        }}
                      />
                    )}
                  </motion.span>
                </motion.a>
              </motion.div>
            ))}
            {rightNavItems.map((item, i) => {
              const adjustedIndex = i + leftNavItems.length;
              return (
                <motion.div
                  key={item.name}
                  className="relative inline-flex"
                  onHoverStart={() => setHoveredItem(adjustedIndex)}
                  onHoverEnd={() => setHoveredItem(null)}
                >
                  <motion.a
                    href={item.href}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="text-primary px-2 sm:px-3 py-0 text-sm sm:text-base whitespace-nowrap font-Montserrat relative"
                  >
                    <motion.span
                      className="relative inline-block lg:mt-5"
                      animate={{
                        y: hoveredItem === adjustedIndex ? -2 : 0,
                      }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      {item.name}
                      {hoveredItem === adjustedIndex && (
                        <motion.span
                          className="absolute bottom-[-4px] left-0 h-[2px] bg-primary"
                          initial={{ width: 0, originX: 0 }}
                          animate={{ width: "100%" }}
                          exit={{ width: 0, originX: 1 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          style={{
                            willChange: "transform",
                          }}
                        />
                      )}
                    </motion.span>
                  </motion.a>
                </motion.div>
              );
            })}
          </div>

          {/* Right Navigation */}
          {/* <div className="flex items-center space-x-4 sm:space-x-6 lg:space-x-12">
            
          </div> */}
        </div>

        {/* Mobile Navigation - Changed from md: to lg: (below 1000px) */}
        <div className="lg:hidden flex items-center justify-between h-16 px-4 relative">
          {/* Logo - Center */}
          <div className="">
            <Link href="/">
              <Image
                src="/assets/inticedelogo.png"
                alt="Inticede Logo"
                width={174}
                height={70}
                className="w-auto h-[50px]"
                priority
              />
            </Link>
          </div>

          {/* Hamburger Menu - Right */}
          <button
            onClick={toggleMenu}
            className="ml-auto inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-primary hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
          >
            {isMenuOpen ? (
              <X className="block h-6 w-6" />
            ) : (
              <Menu className="block h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden fixed top-16 left-0 w-full z-40 bg-white border-t border-gray-200 flex flex-col items-center justify-center space-y-4 py-6"
            >
              {allNavItems.map((item, index) => (
                <motion.div
                  key={index}
                  className="relative inline-block"
                  onHoverStart={() => setHoveredItem(index)}
                  onHoverEnd={() => setHoveredItem(null)}
                >
                  <motion.a
                    href={item.href}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.4 }}
                    className="text-primary px-3 py-2 text-base font-medium relative inline-block"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <motion.span
                      className="relative inline-block"
                      animate={{
                        y: hoveredItem === index ? -2 : 0,
                      }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      {item.name}
                      {hoveredItem === index && (
                        <motion.span
                          className="absolute bottom-[-4px] left-0 h-[2px] bg-black"
                          initial={{ width: 0, originX: 0 }}
                          animate={{ width: "100%" }}
                          exit={{ width: 0, originX: 1 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          style={{
                            willChange: "transform",
                          }}
                        />
                      )}
                    </motion.span>
                  </motion.a>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;

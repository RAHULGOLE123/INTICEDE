"use client";

import React from "react";
import Image from "next/image";

export default function ServicesSection() {
  const services = [
    {
      title: "Buying and Sourcing",
      description:
        "We source premium materials and deliver end-to-end production with vetted vendors, ensuring quality, timeliness, and trend-forward results.",
      image: "/assets/services/services1.png",
    },
    {
      title: "Design & Development",
      description:
        "We offer trend-led design for intimatewear, comfortwear, and sportswear from concept to prototype, backed by ongoing research.",
      image: "/assets/services/services2.png",
    },
    {
      title: "Quality Assurance",
      description:
        "We ensure top-tier quality through multi-stage checks and lab testing, aligned with client standards and strict timelines.",
      image: "/assets/services/services3.png",
    },
    {
      title: "Execution & Logistics",
      description:
        "We ensure smooth execution from order to delivery through tight coordination and proactive management of global and last-mile logistics.",
      image: "/assets/services/services4.png",
    },
  ];

  return (
    <section className="w-full bg-white py-12 md:py-16 mt-10 lg:py-20">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="max-w-3xl mx-auto lg:mx-0 lg:pl-2">
            <h1 className="text-2xl text-left md:text-3xl lg:text-4xl md:text-left font-Gloock text-primary mb-4 lg:text-left">
              Services That Cover Every Touchpoint
            </h1>
            <p className="text-sm md:text-1xl lg:text-[16px] lg:ml-2 font-Montserrat text-black text-left lg:text-left">
              We go beyond service delivery to empower<br /> individuals and businesses to grow and thrive.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 min-[600px]:grid-cols-2 min-[992px]:grid-cols-3 xl:grid-cols-4 gap-6 min-[600px]:gap-8 min-[992px]:gap-10">
          {services.map((service, index) => (
            <div key={index} className="flex flex-col items-center text-left lg:mt-5">
              <h2 className="text-xl font-bold text-[#1A3672] mb-4 font-serif text-center">
                {service.title}
              </h2>
              
              <div className="relative w-full max-w-[280px] h-[250px] min-[600px]:h-[240px] min-[992px]:h-[280px] rounded-xl overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover rounded-xl"
                />
              </div>
              
              <p className="text-[13px] mt-4 min-[992px]:mt-5 text-black font-Montserrat leading-snug w-full max-w-[260px]">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
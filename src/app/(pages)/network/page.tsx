"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

// City Markers with separate mobile and desktop positions
const cities = [
  {
    name: "Mumbai",
    desktop: { top: "67.5%", left: "69%", lineHeight: "150px" },
    mobile: { top: "57%", left: "69.5%", lineHeight: "80px" },
    textPosition: "left",
  },
  {
    name: "Tirupur",
    desktop: { top: "70%", left: "69.5%", lineHeight: "150px" },
    mobile: { top: "60%", left: "69.5%", lineHeight: "100px" },
    textPosition: "left",
  },
  {
    name: "Zhongshan",
    desktop: { top: "66%", left: "76%", lineHeight: "180px" },
    mobile: { top: "55%", left: "76%", lineHeight: "150px" },
    textPosition: "right",
  },
  {
    name: "Dongguan",
    desktop: { top: "62%", left: "79%", lineHeight: "105px" },
    mobile: { top: "56%", left: "78%", lineHeight: "92px" },
    textPosition: "right",
  },
  {
    name: "Shantou",
    desktop: { top: "60%", left: "81%", lineHeight: "105px" },
    mobile: { top: "53%", left: "80%", lineHeight: "60px" },
    textPosition: "right",
  },
  {
    name: "Ahmedabad",
    desktop: { top: "43%", left: "69%", lineHeight: "200px" },
    mobile: { top: "55%", left: "69%", lineHeight: "150px" },
    downward: true,
    textPosition: "left",
  },
  {
    name: "Delhi",
    desktop: { top: "40%", left: "70%", lineHeight: "220px" },
    mobile: { top: "53%", left: "70%", lineHeight: "160px" },
    downward: true,
    textPosition: "left",
  },
  {
    name: "Yiwu",
    desktop: { top: "39%", left: "80%", lineHeight: "200px" },
    mobile: { top: "50%", left: "80%", lineHeight: "110px" },
    downward: true,
    textPosition: "right",
  },
];

export default function NetworkMap() {
  const [hoveredCity, setHoveredCity] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [selectedCity, setSelectedCity] = useState<string | null>(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 1000);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleCityClick = (cityName: string) => {
    setSelectedCity(selectedCity === cityName ? null : cityName);
    setHoveredCity(cityName);
  };

  return (
    <section className="w-full bg-white py-16 flex flex-col md:flex-row gap-10 relative overflow-hidden">
      {/* LEFT INFO */}
      <div className="w-full md:w-1/3 lg:mt-[35px] mt-5 ml-6 md:ml-[60px] md:mt-20 text-center md:text-left">
        <h1 className="text-[70px] md:text-[160px] font-Gloock lg:mt-[-20] text-primary leading-none">08</h1>
        <p className="text-primary font-Montserrat text-lg mb-6 -mt-1 md:ml-3">Cities worldwide</p>

        <div className="flex flex-col md:flex-row gap-8 mb-6 -mt-4">
          <div className="flex flex-col items-center md:items-start">
            <div className="w-10 h-10 rounded-full border-2 border-primary flex items-center justify-center overflow-hidden mb-1">
              <Image 
                src="/assets/network/profile1.png"  
                alt="Profile"
                width={30}
                height={30}
                className="object-contain"
              />
            </div>
            <div className="text-center md:text-left text-sm text-black font-Montserrat">
              <p>1000+</p>
              <p>
                Manufacturing <br /> units
              </p>
            </div>
          </div>
          <div className="flex flex-col items-center md:items-start">
            <div className="w-10 h-10 rounded-full border-2 border-primary flex items-center justify-center overflow-hidden mb-1">
              <Image 
                src="/assets/network/profile1.png"  
                alt="Profile"
                width={30}
                height={30}
                className="object-contain"
              />
            </div>
            <div className="text-center md:text-left text-sm text-[#000000] font-Montserrat">
              <p>10+</p>
              <p>
                Years in lingerie
                <br /> Business
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-center md:justify-start">
          <div className="border-t-2 border-dotted border-gray-400 w-full max-w-[280px] md:max-w-[320px] lg:max-w-[400px] lg:mt-[-5] my-6 mx-4 md:mx-0"></div>
        </div>

        <div>
          <p className="text-primary font-semibold mt-[-15px] mb-2">Areas of expertise</p>
          <div className="grid grid-cols-2 gap-x-0 text-sm text-black">
            <div className="space-y-1">
              <div>Sourcing</div>
              <div>Buying Design</div>
            </div>
            <div className="space-y-1">
              <div>Intimate wear</div>
              <div>Sports wear</div>
            </div>
          </div>
        </div>
      </div>

      {/* MAP SECTION */}
      <div className="relative w-full md:w-2/3 flex flex-col items-center pr-0">
        <div className="relative mt-[-60px] lg:mt-[-115px] lg:ml-[-55px] ml-[-18px] w-full max-w-[1400px] aspect-[16/14]">
          <Image
            src="/assets/NETWORK_page_map.svg"
            alt="World Map"
            fill
            className="object-center"
            priority
          />

          {cities.map((city) => {
            const currentPos = isMobile ? city.mobile : city.desktop;
            const isActive =
              hoveredCity === city.name || selectedCity === city.name;

            return (
              <div
                key={city.name}
                onMouseEnter={() => !isMobile && setHoveredCity(city.name)}
                onMouseLeave={() => !isMobile && setHoveredCity(null)}
                onClick={() => handleCityClick(city.name)}
                className="absolute flex flex-col items-center group cursor-pointer"
                style={{
                  top: currentPos.top,
                  left: currentPos.left,
                  transform: "translate(-50%, -50%)",
                }}
              >
                {/* Desktop view with lines */}
                {!isMobile &&
                  (city.downward ? (
                    <>
                      <div
                        className={`absolute text-clip font-extrabold font-Gloock text-primary transition-all duration-300 ${
                          isActive ? "scale-105 opacity-100" : "opacity-90"
                        } ${
                          city.textPosition === "left" ? "right-2" : "left-2"
                        }`}
                        style={{
                          top: "-10px",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {city.name}
                      </div>
                      <div
                        className={`w-[1.5px] transition-all duration-300 ${
                          isActive ? 'bg-blue-400 h-[calc(100%+10px)]' : 'bg-primary'
                        }`}
                        style={{ height: currentPos.lineHeight }}
                      />
                      <div className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        isActive ? 'bg-green-500 scale-125 ring-2 ring-green-300' : 'bg-primary'
                      }`} />
                    </>
                  ) : (
                    <>
                      <div className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        isActive ? 'bg-green-500 scale-125 ring-2 ring-green-300' : 'bg-primary'
                      }`} />
                      <div 
                        className={`w-[1.5px] transition-all duration-300 ${
                          isActive ? 'bg-blue-400 h-[calc(100%+10px)]' : 'bg-primary'
                        }`}
                        style={{ height: currentPos.lineHeight }}
                      />
                      <div
                        className={`absolute text-clip font-extrabold font-Gloock text-primary transition-all duration-300 ${
                          isActive ? 'scale-105 opacity-100' : 'opacity-90'
                        } ${city.textPosition === 'left' ? 'right-2' : 'left-2'}`}
                        style={{ 
                          bottom: '-10px',
                          whiteSpace: 'nowrap'
                        }}
                      >
                        {city.name}
                      </div>
                    </>
                  ))}

                {/* Mobile view - show dot and name when active */}
                {isMobile && (
                  <>
                    <div className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      isActive ? 'bg-green-500 scale-150 ring-1 ring-green-300' : 'bg-primary'
                    }`} />
                    {isActive && (
                      <div
                        className={`absolute text-clip font-bold font-Montserrat text-primary text-sm ${
                          city.textPosition === 'left' ? 'right-3' : 'left-3'
                        } ${city.downward ? 'top-3' : 'bottom-3'}`}
                        style={{ whiteSpace: 'nowrap' }}
                      >
                        {city.name}
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>

        {isMobile && (
          <div className="w-full px-2 md:px-4 mt-4">
            <div className="bg-white border border-gray-200 rounded-lg shadow-xs p-3">
              <h3 className="text-xs font-semibold text-black mb-3 text-center">
                Our Global Network
              </h3>

              <div className="flex flex-row gap-4 justify-center">
                <div className="flex-1 flex flex-col items-center">
                  <div className="flex items-center justify-center mb-2">
                    <Image
                      src="/assets/network/india.png"
                      alt="India"
                      width={18}
                      height={12}
                      className="mr-1"
                    />
                    <span className="text-xs font-bold text-black">India</span>
                  </div>
                  <div className="space-y-1">
                    {cities.filter(city => 
                      ['Mumbai', 'Tirupur', 'Ahmedabad', 'Delhi'].includes(city.name)
                    ).map((city) => (
                      <div
                        key={city.name}
                        onClick={() => handleCityClick(city.name)}
                        className={`px-1 md:px-2 py-1 rounded text-xs cursor-pointer transition-colors ${
                          selectedCity === city.name 
                            ? 'bg-blue-50 text-blue-600 font-medium' 
                            : 'text-black hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center">
                          <div className={`w-2 h-2 rounded-full mr-1 md:mr-2 ${
                            selectedCity === city.name ? 'bg-orange-400' : 'bg-primary'
                          }`} />
                          {city.name}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex-1 flex flex-col items-center">
                  <div className="flex items-center justify-center mb-2">
                    <Image
                      src="/assets/network/china.png"
                      alt="China"
                      width={18}
                      height={12}
                      className="mr-1"
                    />
                    <span className="text-xs font-bold text-black">China</span>
                  </div>
                  <div className="space-y-1">
                    {cities.filter(city => 
                      ['Zhongshan', 'Dongguan', 'Shantou', 'Yiwu'].includes(city.name)
                    ).map((city) => (
                      <div
                        key={city.name}
                        onClick={() => handleCityClick(city.name)}
                        className={`px-1 md:px-2 py-1 rounded text-xs cursor-pointer transition-colors ${
                          selectedCity === city.name 
                            ? 'bg-blue-50 text-blue-600 font-medium' 
                            : 'text-black hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center">
                          <div className={`w-2 h-2 rounded-full mr-1 md:mr-2 ${
                            selectedCity === city.name ? 'bg-red-600' : 'bg-[#1F3A93]'
                          }`} />
                          {city.name}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-3 pt-2 border-t border-gray-100">
                <div className="flex justify-center gap-2 md:gap-4 text-[0.65rem] font-Montserrat text-black">
                  <span>{cities.length} Cities</span>
                  <span>2 Countries</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

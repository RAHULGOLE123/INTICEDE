import ContactForm from "./ContactForm";
import AdvantagesSection from "./AdvantagesSection";
import HeroSection from "./HeroSection";


import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Inticede | Careers",
  description: "",
};

export default function CareersPage() {
  return (
    <>
      <ContactForm /> 
      <AdvantagesSection />
      <HeroSection />
      
    </>
  );
}
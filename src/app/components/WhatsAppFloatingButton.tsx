import Image from "next/image";
import Link from "next/link";

export default function WhatsAppFloatingButton() {
  return (
    <Link
      href="https://wa.me/917506399935?text=Hi%20there%2C%20I%27m%20interested%20in%20your%20services."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50"
    >
      <div className=" p-3 rounded-full shadow-lg transition-all duration-200 flex items-center justify-center">
        <Image
          src="/assets/WhatsAppS.webp"
          alt="WhatsApp"
          width={30}
          height={30}
          className="w-10 h-10 md:w-16 md:h-16 lg:w-20 lg:h-20 rounded-full"
        />
      </div>
    </Link>
   
  );
}

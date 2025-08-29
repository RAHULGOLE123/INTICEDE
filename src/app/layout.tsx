import type { Metadata } from "next";
import {  Montserrat_Alternates } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import localFont from "next/font/local";
import WhatsAppFloatingButton from "./components/WhatsAppFloatingButton";






export const metadata: Metadata = {
  title: "Inticede",
  description: "",
};

// dynamic metadata for each page

// Custom Grown Font


const gloock = localFont({
  src: '/fonts/Gloock-Regular.ttf',
  display: 'swap',
  weight: '400',
  style: 'normal',
  variable: '--font-Gloock',
});

// Montserrat Alternates from Google Fonts
const montserratAlternates = Montserrat_Alternates({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal'],
  variable: '--font-Montserrat',
  display: 'swap',
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`  ${montserratAlternates.variable} ${gloock.variable}`}>
      <body>
        <Navbar />
        <div className="bg-white">
          {children}
        </div>
         <div className="bg-white">
          <Footer />
        </div>
         <WhatsAppFloatingButton />
      </body>
    </html>
  );
}

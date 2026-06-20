import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "./components/sections/WhatsAppButton";
import ModalWrapper from "./components/ModalWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Inbox Interiors",
  description: "Modern minimalist interior design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative w-full overflow-x-hidden">
        {/* Wrapper ko w-full aur relative rakha hai. 
           Mobile ke liye padding px-4 di hai taaki content na kate.
        */}
        <div className="w-full relative px-4 md:px-0">
          <ModalWrapper>
            {children}
          </ModalWrapper>
        </div>
        
        {/* Button ko main container ke bahar rakha hai */}
        <WhatsAppButton /> 
      </body>
    </html>
  );
}
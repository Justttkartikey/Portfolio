import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import CustomCursor from "@/components/ui/CustomCursor";
import CanvasParticles from "@/components/ui/CanvasParticles";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kartikey | Creative Developer & Software Engineer",
  description: "Crafting award-winning, premium digital experiences and software architectures for luxury and technology brands.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#0B0B0C] text-[#F5F5F7] selection:bg-[#C6A15B] selection:text-black">
        <SmoothScrollProvider>
          <div className="noise-overlay" />
          <CanvasParticles />
          <CustomCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}

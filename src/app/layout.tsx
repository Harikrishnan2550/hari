import type { Metadata } from "next";
import { Bebas_Neue, Plus_Jakarta_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

const clucks = localFont({
  src: "../../public/clucks.regular.otf",
  variable: "--font-clucks",
});

export const metadata: Metadata = {
  title: `${portfolioData.name} | ${portfolioData.title}`,
  description: portfolioData.bio,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${plusJakartaSans.variable} ${clucks.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#121316] text-[#f4f4f5]">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import { ReactNode } from "react";
import "./globals.css";
import Navbar from "./ui/Header/Navbar";
import { Nunito_Sans, Lato, Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const nunito_sans = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});
const lato = Lato({
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
  variable: "--font-lato",
});

export const metadata: Metadata = {
  title: "Tiny Library",
  description: "Find your next favourite book",
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className={`${nunito_sans.className} ${lato.variable}`}>
        <header className="w-full bg-white">
          <Navbar />
        </header>
        {children}
      </body>
    </html>
  );
}

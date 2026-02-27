import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingCTA from "@/components/ui/FloatingCTA";
import SchemaMarkup from "@/components/SchemaMarkup";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "D’ Power Gurus Electrical Solutions Ltd | Professional Electrical Services",
  description: "Licensed electrical contractor in Trinidad and Tobago. Residential & Commercial installations, panel upgrades, wiring, and more.",
  keywords: "electrician, electrical contractor, residential electrical, commercial electrical, panel upgrade, wiring, Trinidad, Tobago",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <SchemaMarkup />
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <FloatingCTA />
      </body>
    </html>
  );
}

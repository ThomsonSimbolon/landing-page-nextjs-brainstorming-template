import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CardioSentinels - AI Heart Disease Detection Platform",
  description: "Deteksi dini kesehatan jantung Anda dengan kecerdasan buatan medis. Cepat, aman, dan divalidasi secara klinis.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen bg-dark-bg text-text-muted transition-colors duration-300">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

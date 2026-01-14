"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, HeartPulse } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Cara Kerja", href: "#how-it-works" },
  { name: "Fitur", href: "#features" },
  { name: "Manfaat", href: "#benefits" },
  { name: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        isScrolled
          ? "bg-dark-bg/80 backdrop-blur-md border-dark-border py-4"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-primary-hover shadow-glow-sm group-hover:shadow-glow-lg transition-all">
             <HeartPulse className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white group-hover:text-primary-light transition-colors">
            CardioSentinels
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-text-muted hover:text-white transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Link
            href="#check-risk"
            className="px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-primary shadow-glow-sm hover:shadow-glow-lg hover:scale-105 active:scale-95 transition-all duration-300"
          >
            Cek Risiko Sekarang
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-text-muted hover:text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-dark-bg border-b border-dark-border p-6 md:hidden flex flex-col gap-4 shadow-2xl animate-fade-in-up">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-base font-medium text-text-muted hover:text-white py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="#check-risk"
            className="w-full text-center px-6 py-3 rounded-full font-semibold text-white bg-gradient-primary shadow-glow-sm"
            onClick={() => setMobileMenuOpen(false)}
          >
            Cek Risiko Sekarang
          </Link>
        </div>
      )}
    </nav>
  );
}

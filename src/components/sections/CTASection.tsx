"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section id="check-risk" className="py-32 bg-dark-bg relative overflow-hidden">
      {/* Background Gradient Mesh */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-bg via-primary/5 to-dark-bg" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/20 blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
          Jangan Tunggu <br className="hidden md:block" /> 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-text-accent">
            Gejala Muncul.
          </span>
        </h2>
        <p className="text-xl text-text-muted mb-10 max-w-2xl mx-auto">
          Kesehatan jantung adalah investasi terbaik Anda. Dapatkan analisis risiko awal hanya dalam 5 menit.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
             <Link
              href="/register"
              className="w-full sm:w-auto px-8 py-4 rounded-full font-bold text-white bg-gradient-primary shadow-glow-sm hover:shadow-glow-lg hover:scale-105 transition-all text-lg"
            >
              Mulai Skrining Gratis
            </Link>
             <Link
              href="/demo"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-medium text-white border border-dark-border hover:bg-white/5 transition-all"
            >
              Lihat Demo <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
        </div>
        
        <p className="mt-8 text-sm text-text-muted opacity-60">
            *Data Anda aman dan terenkripsi sepenuhnya.
        </p>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { ArrowRight, Activity, ShieldCheck, BrainCircuit, HeartPulse } from "lucide-react";
import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 pb-12 overflow-hidden bg-dark-bg">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-hero-glow opacity-60 z-0 pointer-events-none" />
      
      {/* Animated Particles/Orbs (Optional CSS) */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-primary/20 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-primary-light/10 rounded-full blur-[120px]" />

      <div className="container mx-auto px-6 md:px-12 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div className="max-w-2xl animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-sm font-medium text-text-accent">
              Teknologi AI Medis Generasi Terbaru
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 text-white text-transparent bg-clip-text">
            Lindungi Jantung Anda dengan <br className="hidden md:block" />
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Analisis AI Terpercaya
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-text-muted mb-8 leading-relaxed max-w-lg">
            Teknologi kecerdasan buatan kami membantu mendeteksi risiko penyakit jantung lebih awal. Cepat, aman, dan divalidasi secara klinis oleh dokter spesialis.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="#check-risk"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-white bg-gradient-primary shadow-glow-sm hover:shadow-glow-lg hover:scale-105 transition-all"
            >
              Cek Risiko Sekarang
              <ArrowRight className="w-5 h-5" />
            </Link>
            
            <Link
              href="#how-it-works"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-medium text-white border border-dark-border hover:bg-white/5 transition-all"
            >
              Pelajari Cara Kerjanya
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-6 text-sm text-text-muted">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-500" />
              <span>Data Terenkripsi</span>
            </div>
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary-light" />
              <span>Akurasi Tinggi</span>
            </div>
          </div>
        </div>

        {/* Visual Content (Abstract AI Heart Visualization) */}
        <div className="relative hidden lg:flex justify-center items-center">
            {/* Central Visual */}
            <div className="relative w-[500px] h-[500px]">
                {/* Rings */}
                <div className="absolute inset-0 border border-primary/20 rounded-full animate-[spin_10s_linear_infinite]" />
                <div className="absolute inset-8 border border-primary/10 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                
                {/* Core */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative w-48 h-48 bg-gradient-to-br from-primary via-primary-hover to-purple-900 rounded-3xl rotate-45 shadow-glow-lg flex items-center justify-center">
                        <HeartPulse className="w-24 h-24 text-white -rotate-45" />
                        
                        {/* Floating Nodes */}
                        <div className="absolute -top-12 -right-4 bg-dark-card p-3 rounded-xl border border-dark-border shadow-lg animate-bounce">
                           <BrainCircuit className="w-6 h-6 text-text-accent" />
                        </div>
                         <div className="absolute -bottom-8 -left-4 bg-dark-card p-3 rounded-xl border border-dark-border shadow-lg animate-bounce delay-700">
                           <Activity className="w-6 h-6 text-emerald-400" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}

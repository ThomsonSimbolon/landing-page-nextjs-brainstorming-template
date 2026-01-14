"use client";

import { UserPlus, BrainCircuit, FileHeart } from "lucide-react";

const steps = [
  {
    title: "Masukkan Data Kesehatan",
    description: "Isi data kesehatan dasar Anda dengan aman pada formulir terenkripsi kami.",
    icon: UserPlus,
  },
  {
    title: "Analisis AI Instan",
    description: "Algoritma kami memproses 50+ biomarker dalam hitungan detik untuk mendeteksi pola.",
    icon: BrainCircuit,
  },
  {
    title: "Dapatkan Hasil",
    description: "Terima laporan risiko yang mudah dipahami dan rekomendasi langkah selanjutnya.",
    icon: FileHeart,
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-dark-bg relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            3 Langkah Mudah Menuju Ketenangan Pikiran
          </h2>
          <p className="text-lg text-text-muted">
            Proses pemeriksaan yang cepat, tanpa prosedur invasif, dan dapat dilakukan dari mana saja.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-primary/0 via-primary/30 to-primary/0" />

          {steps.map((step, index) => (
            <div key={index} className="relative flex flex-col items-center text-center group">
              <div className="relative z-10 w-24 h-24 rounded-2xl bg-dark-card border border-dark-border flex items-center justify-center mb-6 shadow-glow-sm group-hover:shadow-glow-lg group-hover:-translate-y-2 transition-all duration-300">
                <step.icon className="w-10 h-10 text-primary-light group-hover:text-white transition-colors" />
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-sm font-bold text-white border-4 border-dark-bg">
                  {index + 1}
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary-light transition-colors">
                {step.title}
              </h3>
              <p className="text-text-muted leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

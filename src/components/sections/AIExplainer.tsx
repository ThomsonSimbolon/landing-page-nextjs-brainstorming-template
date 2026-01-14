"use client";

import { CheckCircle2, Heart } from "lucide-react";

export function AIExplainer() {
  return (
    <section className="py-24 bg-dark-bg relative">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
        
      <div className="container mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-12 items-center">
        {/* Visual */}
        <div className="relative order-2 lg:order-1 flex justify-center">
           <div className="relative w-80 h-80 md:w-96 md:h-96">
                <div className="absolute inset-0 border-2 border-primary/30 rounded-full animate-[spin_20s_linear_infinite]" />
                <div className="absolute inset-4 border border-dashed border-primary/20 rounded-full animate-[spin_30s_linear_infinite_reverse]" />
                
                {/* Shield Effect */}
                <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent rounded-full flex items-center justify-center backdrop-blur-sm">
                    <Heart className="w-32 h-32 text-primary animate-pulse" />
                </div>
                
                {/* Floating "Data Points" */}
                <div className="absolute top-10 right-10 w-3 h-3 bg-emerald-400 rounded-full shadow-[0_0_15px_rgba(52,211,153,0.8)] animate-bounce" />
                <div className="absolute bottom-20 left-10 w-2 h-2 bg-text-accent rounded-full shadow-[0_0_10px_rgba(196,181,253,0.8)] animate-pulse" />
           </div>
        </div>

        {/* Text */}
        <div className="order-1 lg:order-2">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Bukan Sihir, Tapi <span className="text-primary-light">Sains.</span>
          </h2>
          <p className="text-lg text-text-muted mb-8 leading-relaxed">
            AI kami tidak menggantikan dokter. Ia bekerja seperti asisten canggih yang membaca ribuan data kesehatan dalam sekejap, membantu Anda dan dokter Anda membuat keputusan yang lebih baik.
          </p>
          
          <ul className="space-y-4">
            {[
                "Analisis berbasis data klinis yang valid",
                "Mempelajari pola dari jutaan kasus serupa",
                "Transparan dan dapat dijelaskan (Explainable AI)"
            ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-text-muted">{item}</span>
                </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

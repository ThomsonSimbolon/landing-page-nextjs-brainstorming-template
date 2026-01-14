"use client";

import { Building2, Stethoscope, ShieldCheck, Lock, Activity } from "lucide-react";

const partners = [
  { name: "MedTech Asia", icon: Building2 },
  { name: "HealthSecure", icon: ShieldCheck },
  { name: "Klinik Harapan", icon: Stethoscope },
  { name: "BioGuard", icon: Lock },
  { name: "JantungSehat", icon: Activity },
];

export function TrustSignal() {
  return (
    <section className="py-10 bg-dark-card border-y border-dark-border/50">
      <div className="container mx-auto px-6 md:px-12 text-center">
        <p className="text-sm font-medium text-text-muted mb-8 uppercase tracking-wider">
          Dipercaya oleh 50+ Klinik & Partner Medis
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70">
            {partners.map((partner) => (
                <div key={partner.name} className="flex items-center gap-2 group cursor-default">
                    <partner.icon className="w-8 h-8 text-text-muted group-hover:text-primary-light transition-colors" />
                    <span className="text-lg font-bold text-text-muted group-hover:text-white transition-colors">
                        {partner.name}
                    </span>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
}

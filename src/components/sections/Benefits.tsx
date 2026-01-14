"use client";

import { Check } from "lucide-react";

export function Benefits() {
  return (
    <section id="benefits" className="py-24 bg-dark-card border-y border-dark-border">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* For Patients */}
          <div>
            <div className="inline-block px-4 py-2 rounded-lg bg-emerald-500/10 text-emerald-400 font-bold text-sm mb-6">
              UNTUK PASIEN
            </div>
            <h3 className="text-3xl font-bold text-white mb-6">
              Ketenangan Pikiran untuk Anda & Keluarga
            </h3>
            <ul className="space-y-4">
              {[
                "Hasil skrining instan tanpa menunggu berhari-hari",
                "Privasi data kesehatan terjamin sepenuhnya",
                "Rekomendasi gaya hidup yang dipersonalisasi",
                "Dapat diakses 24/7 dari rumah"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="rounded-full bg-emerald-500/20 p-1 mt-0.5">
                    <Check className="w-4 h-4 text-emerald-400" />
                  </div>
                  <span className="text-text-muted">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* For Doctors */}
          <div>
            <div className="inline-block px-4 py-2 rounded-lg bg-primary/10 text-primary-light font-bold text-sm mb-6">
              UNTUK KLINIK & DOKTER
            </div>
            <h3 className="text-3xl font-bold text-white mb-6">
              Alat Triase Cerdas untuk Efisiensi Klinis
            </h3>
            <ul className="space-y-4">
              {[
                "Identifikasi pasien berisiko tinggi lebih awal",
                "Kurangi beban administrasi dengan laporan otomatis",
                "Integrasi mudah dengan sistem rekam medis elektronik",
                "Validasi klinis yang transparan"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="rounded-full bg-primary/20 p-1 mt-0.5">
                    <Check className="w-4 h-4 text-primary-light" />
                  </div>
                  <span className="text-text-muted">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

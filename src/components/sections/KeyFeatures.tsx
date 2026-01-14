"use client";

import { Search, Lock, FileText, Smartphone, Zap, UserCheck } from "lucide-react";

const features = [
  {
    title: "Deteksi Dini Akurat",
    description: "Mengidentifikasi pola risiko halus yang sering terlewatkan oleh pemeriksaan standar.",
    icon: Search,
  },
  {
    title: "Privasi Prioritas Utama",
    description: "Data Anda dienkripsi dengan standar medis AES-256 dan tidak pernah dijual.",
    icon: Lock,
  },
  {
    title: "Laporan Ramah Pasien",
    description: "Penjelasan sederhana tanpa istilah medis yang membingungkan.",
    icon: FileText,
  },
  {
    title: "Akses Dimana Saja",
    description: "Cek kesehatan jantung Anda dari smartphone atau laptop kapan saja.",
    icon: Smartphone,
  },
  {
    title: "Analisis Real-Time",
    description: "Hasil keluar dalam hitungan detik berkat infrastruktur cloud AI kami.",
    icon: Zap,
  },
  {
    title: "Validasi Dokter",
    description: "Model AI yang dilatih dan diawasi oleh kardiolog terkemuka.",
    icon: UserCheck,
  },
];

export function KeyFeatures() {
  return (
    <section id="features" className="py-24 bg-dark-bg">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16 md:flex md:items-end md:justify-between">
            <div className="max-w-2xl">
                 <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                    Mengapa Memilih CardioSentinels?
                </h2>
                <p className="text-lg text-text-muted">
                    Kami menggabungkan akurasi medis dengan kenyamanan teknologi modern.
                </p>
            </div>
            
             <a href="#bg" className="hidden md:inline-flex items-center gap-2 text-primary-light hover:text-white transition-colors mt-4 md:mt-0">
                Lihat specs teknologi &rarr;
            </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-3xl bg-dark-card border border-dark-border hover:border-primary/50 hover:bg-white/[0.02] transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-6 h-6 text-primary group-hover:text-primary-light" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-text-muted leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

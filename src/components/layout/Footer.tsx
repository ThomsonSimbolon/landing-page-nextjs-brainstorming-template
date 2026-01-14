import Link from "next/link";
import { HeartPulse, Github, Twitter, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-dark-card pt-20 pb-10 border-t border-dark-border">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 rounded-lg bg-primary/20">
                <HeartPulse className="w-6 h-6 text-primary" />
              </div>
              <span className="text-xl font-bold text-white">CardioSentinels</span>
            </div>
            <p className="text-text-muted mb-6 max-w-sm">
              Membawa standar medis klinis ke dalam genggaman Anda melalui kekuatan kecerdasan buatan yang etis dan aman.
            </p>
            <div className="flex gap-4">
              {[Github, Twitter, Linkedin].map((Icon, i) => (
                <Link key={i} href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-text-muted hover:text-white transition-colors">
                  <Icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-white mb-6">Platform</h4>
            <ul className="space-y-4">
              {['Cara Kerja', 'Fitur', 'Untuk Dokter', 'Harga', 'FAQ'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-text-muted hover:text-primary-light transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6">Legal</h4>
            <ul className="space-y-4">
              {['Privasi', 'Syarat & Ketentuan', 'Disclaimer Medis', 'Kebijakan Cookie'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-text-muted hover:text-primary-light transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-dark-border pt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-text-muted">
            © 2024 CardioSentinels. All rights reserved.
          </p>
          <div className="text-xs text-text-muted/60 max-w-md text-center md:text-right">
            Disclaimer: CardioSentinels adalah alat skrining. Hasil bukan diagnosa medis. Hubungi dokter untuk saran profesional.
          </div>
        </div>
      </div>
    </footer>
  );
}

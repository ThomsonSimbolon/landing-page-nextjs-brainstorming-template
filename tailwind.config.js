/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // --- 1. Background ---
        dark: {
          bg: '#0b0422',       // Deep Void (Background Utama - Sesuai Screenshot)
          card: '#150d2e',     // Card sedikit lebih terang
          border: 'rgba(255, 255, 255, 0.1)', // Border transparan untuk glass effect
        },
        
        // --- 2. Primary / Brand Color ---
        primary: {
          DEFAULT: '#8247FF', // Base Violet
          hover: '#703BF7',   // Hover state
          light: '#A78BFA',   // Aksen lebih terang (Violet-400)
        },
        
        // --- 3. Typography ---
        text: {
          main: '#FFFFFF',     // Judul
          // REVISI: Menggunakan abu-abu dengan tint ungu agar menyatu dengan bg
          muted: '#b9b6c6',    
          accent: '#C4B5FD',   
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], 
      },
      backgroundImage: {
        // --- 4. Gradient Tombol (Pixel Perfect) ---
        // Revisi: Gradasi lebih tajam dari Violet elektrik ke Ungu Deep
        'gradient-primary': 'linear-gradient(90deg, #8247FF 0%, #6E26D9 100%)',
        
        // Efek Glow Background (Hero)
        'hero-glow': 'radial-gradient(circle at 50% 50%, rgba(130, 71, 255, 0.18) 0%, rgba(11, 4, 34, 0) 50%)',
      },
      boxShadow: {
        // Shadow "Try AI Examples" (Lebih lembut tapi luas)
        'glow-sm': '0 0 20px -5px rgba(130, 71, 255, 0.5)',
        'glow-lg': '0 0 50px -10px rgba(130, 71, 255, 0.6)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}

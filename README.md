# CardioSentinels - AI Heart Disease Detection Platform

CardioSentinels is a modern, high-performance landing page for a medical AI platform. It is designed to bridge the gap between clinical trust and modern SaaS aesthetics, featuring a "Dark Void / Violet" theme with glassmorphism effects.

![Project Preview](https://via.placeholder.com/1200x600?text=CardioSentinels+Preview)

## 🚀 Features

- **Modern Medical Tech UI**: A premium dark theme (`#0b0422`) with violet gradients and emerald accents.
- **Responsive Design**: Fully responsive layout optimized for mobile, tablet, and desktop.
- **Performance Optimized**: Built on Next.js 16 with static component optimization and efficient Tailwind CSS v4 styling.
- **Interactive Elements**: Smooth scroll animations, hover effects, and engaging micro-interactions.
- **Modular Components**: Clean architecture with reusable UI components for scalability.

## 🛠 Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Font**: [Inter](https://fonts.google.com/specimen/Inter) (via `next/font`)

## 📂 Project Structure

```bash
src/
├── app/
│   ├── layout.tsx       # Root layout (Metadata, Fonts, Navbar, Footer)
│   ├── page.tsx         # Main landing page assembly
│   └── globals.css      # Global styles & Tailwind imports
├── components/
│   ├── layout/          # Navbar, Footer
│   └── sections/        # Page sections (Hero, Features, etc.)
└── lib/
    └── utils.ts         # Utility for class merging (clsx + tailwind-merge)
```

## 🏁 Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm or yarn

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/yourusername/cardio-sentinels.git
    cd cardio-sentinels
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

### Running Locally

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

Create an optimized production build:

```bash
npm run build
```

The output will be generated in the `.next` folder. You can start the production server with `npm start`.

## 🎨 Customization

### Theme Configuration

The visual identity is defined in `tailwind.config.js`. You can verify or modify the tokens here:

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#0b0422',       // Main Background
          card: '#150d2e',     // Card Background
        },
        primary: {
          DEFAULT: '#8247FF', // Brand Color
          hover: '#703BF7',
        }
      }
      // ...
    }
  }
}
```

### Content Editing

- **Landing Page Sections**: Edit files in `src/components/sections/` to change text, icons, or layout.
- **Navigation Links**: Update `navLinks` array in `src/components/layout/Navbar.tsx`.
- **Metadata**: Modify `metadata` object in `src/app/layout.tsx`.

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).

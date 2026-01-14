import { HeroSection } from "@/components/sections/HeroSection";
import { TrustSignal } from "@/components/sections/TrustSignal";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { KeyFeatures } from "@/components/sections/KeyFeatures";
import { AIExplainer } from "@/components/sections/AIExplainer";
import { Benefits } from "@/components/sections/Benefits";
import { CTASection } from "@/components/sections/CTASection";

export default function Home() {
  return (
    <div className="flex flex-col gap-0 overflow-x-hidden">
      <HeroSection />
      <TrustSignal />
      <HowItWorks />
      <KeyFeatures />
      <AIExplainer />
      <Benefits />
      <CTASection />
    </div>
  );
}

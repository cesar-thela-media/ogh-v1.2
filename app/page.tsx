import { HeroSection } from "@/components/sections/hero";
import { FeaturedListingsSection } from "@/components/sections/featured-listings";
import { NeighborhoodsSection } from "@/components/sections/neighborhoods";
import { WhySection } from "@/components/sections/why";
import { CertificationsSection } from "@/components/sections/certifications";
import { CoastalLivingSection } from "@/components/sections/coastal-living";
import { WaveDivider } from "@/components/sections/wave-divider";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      {/* Bridge SQS black hero into brand sand sections */}
      <WaveDivider
        className="text-[var(--color-sand-warm)] bg-black"
        fill="currentColor"
      />
      <FeaturedListingsSection />
      <WaveDivider
        className="text-[var(--color-secondary)] bg-[var(--color-sand-warm)]"
        fill="currentColor"
      />
      <NeighborhoodsSection />
      <WaveDivider
        className="text-[var(--color-sand-50)] bg-[var(--color-secondary)]"
        fill="currentColor"
      />
      <WhySection />
      <WaveDivider
        className="text-[var(--color-secondary)] bg-[var(--color-sand-50)]"
        fill="currentColor"
      />
      <CertificationsSection />
      <CoastalLivingSection />
    </>
  );
}

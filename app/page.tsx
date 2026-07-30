import HeroLanding from "@/components/site/hero-landing";
import FeatureIntegrity from "@/components/site/feature-integrity";
import ServicesSection from "@/components/site/services-section";
import FeaturedHomes from "@/components/site/featured-homes";
import CommunitiesSection from "@/components/site/communities";
import AssociationsStrip from "@/components/site/associations-strip";
import SiteTestimonials from "@/components/site/testimonials";
import SiteCtaBand from "@/components/site/cta-band";
import { Reveal } from "@/components/motion/reveal";

/**
 * Landing assembled from themed ShadcnSpace block layouts:
 * hero-29 · feature-24 · services-07 · product-listing · product-category
 * · logo-cloud (static) · testimonial-12 · cta-02
 */
export default function HomePage() {
  return (
    <>
      <HeroLanding />
      <Reveal>
        <FeatureIntegrity />
      </Reveal>
      <Reveal delay={0.04}>
        <ServicesSection />
      </Reveal>
      <Reveal delay={0.04}>
        <CommunitiesSection />
      </Reveal>
      <Reveal delay={0.04}>
        <FeaturedHomes limit={6} />
      </Reveal>
      <Reveal delay={0.04}>
        <AssociationsStrip />
      </Reveal>
      <Reveal delay={0.04}>
        <SiteTestimonials />
      </Reveal>
      <Reveal>
        <SiteCtaBand />
      </Reveal>
    </>
  );
}

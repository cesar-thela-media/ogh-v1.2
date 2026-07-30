import Navbar from "@/components/shadcn-space/blocks/hero-29/navbar";
import type { NavigationSection } from "@/components/shadcn-space/blocks/hero-29/navbar";
import HeroSection from "@/components/shadcn-space/blocks/hero-29/hero";

const navigationData: NavigationSection[] = [
  {
    title: "Work",
    href: "#",
    isActive: true,
  },
  {
    title: "Services",
    href: "#",
  },
  {
    title: "About us",
    href: "#",
  },
  {
    title: "Careers",
    href: "#",
  },
  {
    title: "Journal",
    href: "#",
  },
];

const Hero29Page = () => {
  return (
    <>
      <Navbar navigationData={navigationData} />
      <HeroSection />
    </>
  );
};

export default Hero29Page;

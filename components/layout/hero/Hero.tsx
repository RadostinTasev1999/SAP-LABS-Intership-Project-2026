"use client";

import HeroLayoutCards from "./HeroLayoutCards";
import HeroLayoutTop from "./HeroLayoutTop";
import { useHomepage } from "@/features/hooks/landingPage/useHomepage";

import { LandingpageContext } from "@/lib/context/LandingPageContext";

export default function AppHero() {
  const { pageData } = useHomepage();

  const { heroData, layoutCardData } = pageData;

  return (
    <LandingpageContext.Provider value={{ heroData, layoutCardData }}>
      <section className="relative overflow-hidden py-6 mt-[96px]">
        {/* Heading & Quote Form */}
        <HeroLayoutTop />
        {/* Company Service Info Cards */}
        <HeroLayoutCards />
      </section>
    </LandingpageContext.Provider>
  );
}

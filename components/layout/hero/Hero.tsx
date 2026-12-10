"use client"

import HeroLayoutCards from "./HeroLayoutCards";
import HeroLayoutTop from "./HeroLayoutTop";

import { useFetchHomePage } from "@/features/hooks/landingPage/useFetchHomepage";
import { LandingpageContext } from "@/lib/context/LandingPageContext";

export default function AppHero() {

  const { pageData } = useFetchHomePage();
  
  return (
    <LandingpageContext.Provider value={{ pageData }}>
    <section className="relative overflow-hidden py-6 mt-[96px]">
      {/* Heading & Quote Form */}
      <HeroLayoutTop />
      {/* Company Service Info Cards */}
      <HeroLayoutCards />
    </section>
    </LandingpageContext.Provider>
  );
}

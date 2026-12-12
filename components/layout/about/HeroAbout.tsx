'use client'

import AboutSectionHeader from "./AboutSectionHeader";
import AboutValuesGrid from "./AboutValuesGrid";
import { useAboutInfo } from "@/features/hooks/landingPage/useAboutInfo";

export default function HeroAbout() {

  const { aboutData } = useAboutInfo();

  
  return (
    <section className="mx-auto space-y-8 px-4 py-24 md:px-6 max-w-[1400px]">
      {/* Section Header */}
      <AboutSectionHeader sectionHeader={aboutData.sectionHeader} />

      {/* Values Grid */}
      <AboutValuesGrid valueCards={aboutData.valueCards} />
    </section>
  );
}

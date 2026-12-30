"use client";

import AboutValuesGrid from "./AboutValuesGrid";
import { useAboutInfo } from "@/features/hooks/landingPage/useAboutInfo";
import SectionHeader from "@/components/layout/section-headers/SectionHeader";

export default function HeroAbout() {
  const { aboutData } = useAboutInfo();

  const { sectionHeader, valueCards } = aboutData;

  return (
    <section
      id="hero-about"
      className="mx-auto max-w-7xl space-y-8 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      {/* Section Header */}
      <SectionHeader
        eyebrow={sectionHeader.header}
        heading={sectionHeader.sub_header}
        description={sectionHeader.text}
      />
      {/* Values Grid */}
      <AboutValuesGrid valueCards={valueCards} />
    </section>
  );
}

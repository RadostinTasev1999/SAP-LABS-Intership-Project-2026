"use client";

import HeroServiceLeft from "./HeroServiceLeft";
import HeroServiceRight from "./HeroServiceRight";
import { useFetchServiceInfo } from "@/features/hooks/landingPage/useFetchServiceInfo";
import { ServiceContext } from "@/lib/context/ServiceSectionContext";
import SectionHeader from "@/components/layout/section-headers/SectionHeader";

export default function HeroServiceInfo() {
  const { serviceInfo } = useFetchServiceInfo();

  const { sectionHeader, serviceIntro, serviceDetails } = serviceInfo;

  return (
    <ServiceContext.Provider value={{ serviceIntro, serviceDetails }}>
      <section
        id="hero-service-info"
        className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow={sectionHeader.header}
            heading={sectionHeader.sub_header}
            description={sectionHeader.text}
          />
        </div>
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {/* Left column: Main content */}
          <HeroServiceLeft />
          {/* Right column: Cost factors */}
          <HeroServiceRight />
        </div>
      </section>
    </ServiceContext.Provider>
  );
}

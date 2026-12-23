"use client";

import HeroServiceLeft from "./HeroServiceLeft";
import HeroServiceRight from "./HeroServiceRight";
import { useFetchServiceInfo } from "@/features/hooks/landingPage/useFetchServiceInfo";
import { ServiceContext } from "@/lib/context/ServiceSectionContext";

export default function HeroServiceInfo() {
  const { serviceInfo } = useFetchServiceInfo();

  const { serviceIntro, serviceDetails } = serviceInfo;

  return (
    <ServiceContext.Provider value={{ serviceIntro, serviceDetails }}>
      <section id="hero-service-info" className="bg-white/90 py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 md:grid-cols-2 lg:grid-cols-12">
          {/* Left column: Main content */}
          <HeroServiceLeft />
          {/* Right column: Cost factors */}
          <HeroServiceRight />
        </div>
      </section>
    </ServiceContext.Provider>
  );
}

"use client";

import ServiceCardsContainer from "@/components/layout/services/ServiceCardContainer";
import ServiceDetails from "@/components/layout/services/ServiceDetails";

import SectionHeader from "../section-headers/SectionHeader";
import { useServicesData } from "@/features/hooks/landingPage/useServicesData";
import { HeroServiceContext } from "@/lib/context/HeroServiceContext";

export default function HeroServices() {
  const { serviceData } = useServicesData();

  const { sectionHeader, serviceCards, serviceDetails } = serviceData;

  return (
    <HeroServiceContext.Provider value={{ serviceCards, serviceDetails }}>
      <section
        id="hero-services"
        className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow={sectionHeader.header}
            heading={sectionHeader.sub_header}
            description={sectionHeader.text}
          />
          {/* Services container */}
          <ServiceCardsContainer />
          {/* Service Details container */}
          <ServiceDetails />
        </div>
      </section>
    </HeroServiceContext.Provider>
  );
}

"use client";

import { ServiceCards, ServiceDetails } from "@/lib/definitions";
import { createContext, useContext } from "react";

// sectionHeader: AppSectionHeader
type HeroServiceContextType = {
  serviceCards: ServiceCards;
  serviceDetails: ServiceDetails;
};

export const HeroServiceContext = createContext<HeroServiceContextType | null>(
  null,
);

export const useHeroServiceContext = () => {
  const context = useContext(HeroServiceContext);

  if (!context) {
    throw new Error(
      "Cannot read Context outside of HeroServiceContext Provider",
    );
  }

  return context;
};

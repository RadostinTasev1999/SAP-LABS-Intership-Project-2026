"use client";

import { HeroServiceDetails, HeroServiceIntro } from "@/lib/definitions";
import { createContext, useContext } from "react";

type ServiceContextType = {
  serviceIntro: HeroServiceIntro;
  serviceDetails: HeroServiceDetails;
};

export const ServiceContext = createContext<ServiceContextType | null>(null);

export const useServiceContext = () => {
  const context = useContext(ServiceContext);
  // context = { serviceInfo }
  if (!context) {
    throw new Error(
      "useServiceContext must be used within ServiceContext.Provider",
    );
  }

  return context;
};

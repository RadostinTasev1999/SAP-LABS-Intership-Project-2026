"use client";

import {
  HeroServiceDetails,
  HeroServiceIntro,
  AppSectionHeader,
} from "@/lib/definitions";
import { useState } from "react";
import { heroService } from "@/lib/placeholderdata";

export type ServiceInfoType = {
  sectionHeader: AppSectionHeader;
  serviceIntro: HeroServiceIntro;
  serviceDetails: HeroServiceDetails;
};

export const useFetchServiceInfo = () => {
  const [serviceInfo] = useState(heroService);

  return {
    serviceInfo,
  };
};

"use client";

import { useState } from "react";
import { heroServiceData } from "@/lib/placeholderdata";

export const useServicesData = () => {
  const [serviceData] = useState(heroServiceData);

  return {
    serviceData,
  };
};

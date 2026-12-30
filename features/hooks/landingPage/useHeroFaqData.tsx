"use client";

import { useState } from "react";
import { faqData } from "@/lib/placeholderdata";

export const useHeroFaqData = () => {
  const [heroFaq] = useState(faqData);

  return {
    heroFaq,
  };
};

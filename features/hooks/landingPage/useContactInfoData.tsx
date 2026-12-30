"use client";
import { useState } from "react";
import { contactInfoData } from "@/lib/placeholderdata";

export const useContactInfoData = () => {
  const [contactInfo] = useState(contactInfoData);

  return {
    contactInfo,
  };
};

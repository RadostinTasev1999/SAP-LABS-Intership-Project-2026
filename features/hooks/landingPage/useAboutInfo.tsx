import { heroAbout } from "@/lib/placeholderdata";
import { useState } from "react";
import { RecordKeys } from "@/lib/definitions";

export type HeroAboutType = {
  sectionHeader: {
    header: string;
    sub_header: string;
    text: string;
  };
  valueCards: {
    id: number;
    icon: RecordKeys;
    text: string;
    heading: string;
  }[];
};

export const useAboutInfo = () => {
  const [aboutData] = useState<HeroAboutType>(heroAbout);

  return {
    aboutData,
  };
};

import { heroAbout } from "@/lib/placeholderdata";
import { useState } from "react";
import { RecordKeys } from '@/lib/definitions'

export type HeroAboutType = {
  valueCards: {
    id: number;
    icon: RecordKeys;
    text: string;
    heading: string;
  }[];
  sectionHeader: {
    text: string;
    heading: string;
  };
};

export const useAboutInfo = () => {

    const [aboutData, setAboutData] = useState<HeroAboutType>(heroAbout);

   

    return {
        aboutData
    }

}
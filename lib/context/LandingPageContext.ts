import { createContext, useContext } from "react";
import { AppHeroData } from "../definitions";
import { HeroLayoutCardData } from "../definitions";

export type PageDataType = {
  heroData: AppHeroData;
  layoutCardData: HeroLayoutCardData;
};

export const LandingpageContext = createContext<PageDataType | null>(null);

export const useLandingpageContext = () => {
  const context = useContext(LandingpageContext);
  if (!context) {
    throw new Error(
      "Cannot read context outside of LandingpageContext.Provider",
    );
  }
  return context;
};

import { createContext, useContext } from "react";
import { AppHeroData } from "../definitions";
import { HeroLayoutCardData } from "../definitions";

export type PageDataType = {
    heroData: AppHeroData
    layoutCardData: HeroLayoutCardData
}

type ContextType = {
    pageData: PageDataType | null
}

export const LandingpageContext = createContext<ContextType | null>(null);

export const useLandingpageContext = () => {

    return useContext(LandingpageContext)
}
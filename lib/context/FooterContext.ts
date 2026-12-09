import { createContext, useContext } from "react";
import { FooterGridData } from "../definitions";
import { FooterBottomData } from "../definitions";


export type FooterResponseType = {
    footerGrid: FooterGridData,
    footerDetails: FooterBottomData,
}
/*
    {
                footerGrid: result[0].json_data,
                footerDetails: result[1].json_data
            }
*/

type FooterContextType = {
    footerData: FooterResponseType | null
}

export const FooterContext = createContext<FooterContextType | null>(null)

export const useFooterContext = () => {

    return useContext(FooterContext)
}

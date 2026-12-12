import { createContext, useContext } from "react";
import { FooterGridData } from "../definitions";
import { FooterBottomData } from "../definitions";


export type FooterType = {
    footerGrid: FooterGridData,
    footerDetails: FooterBottomData,
}
/*
    {
                footerGrid: result[0].json_data,
                footerDetails: result[1].json_data
            }
*/


export const FooterContext = createContext<FooterType | null>(null)

export const useFooterContext = () => {

    const context = useContext(FooterContext);
    if (!context) {
        throw new Error('FooterContext cannot be read outside of FooterContext.Provider')
    }
   
    return context
}

'use client'

import { createContext, useContext } from "react";
import { ServiceInfoType } from '@/features/hooks/landingPage/useFetchServiceInfo'


export const ServiceContext = createContext<ServiceInfoType | null>(null);

export const useServiceContext = () => {

    const context = useContext(ServiceContext)
    // context = { serviceInfo }
    if (!context) {
        throw new Error(
            "useServiceContext must be used within ServiceContext.Provider"
        )
    }

    return context

}
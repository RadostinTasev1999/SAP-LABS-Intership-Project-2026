'use client'

import { createContext, useContext } from "react";
import {ServiceInfoType} from '@/features/hooks/landingPage/useFetchServiceInfo'

type ServiceContextType = {
    serviceInfo: ServiceInfoType
}

export const ServiceContext = createContext<ServiceContextType | null>(null);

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
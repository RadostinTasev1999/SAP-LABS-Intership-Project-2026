'use client'

import { HeroServiceDetails, HeroServiceIntro } from '@/lib/definitions'
import { useState } from "react"
import { heroService } from '@/lib/placeholderdata'

export type ServiceInfoType = {
    serviceIntro: HeroServiceIntro
    serviceDetails: HeroServiceDetails
}

export const useFetchServiceInfo = () => {

    const [serviceInfo, setServiceInfo] = useState(heroService)

    
   

    return {
        serviceInfo
    }

}
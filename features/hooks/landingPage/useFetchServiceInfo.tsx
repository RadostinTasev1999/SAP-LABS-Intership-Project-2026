'use client'

import { useState, useEffect } from "react"
import { id_mapper } from "@/features/shared/utils/utils"
import { HeroServiceIntro } from '@/lib/definitions'
import { HeroServiceDetails } from '@/lib/definitions'

export type ServiceInfoType = {
    serviceIntro: HeroServiceIntro
    serviceDetails: HeroServiceDetails
}

export const useFetchServiceInfo = () => {

    const [serviceInfo, setServiceInfo] = useState<ServiceInfoType | null>(null)

    
    useEffect(() => {

        const fetchData = async() => {
            try {
                const BASE_URL = process.env.NEXT_PUBLIC_SERVER_URL

                if (!BASE_URL) {
                    throw new Error('Error retrieveing BASE_URL from environment variable')
                }

                const id = id_mapper.layoutServiceData; // 5
                const API_URL = `${BASE_URL}/landingpage/${id}`

                const response = await fetch(API_URL);

                if (!response.ok) {
                   throw new Error('Error fetching data from DB') 
                }

                const result = await response.json();

                const data = result.json_data;

                setServiceInfo(data);

            } catch (error) {
                throw new Error(`Error fetching DB: ${error}`)
            }
        }

        fetchData()

    },[])

    return {
        serviceInfo
    }

}
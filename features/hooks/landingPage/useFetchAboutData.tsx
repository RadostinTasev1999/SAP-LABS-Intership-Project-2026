import { useState, useEffect } from "react"
import { id_mapper } from "@/features/shared/utils/utils";
import { ValueCards } from "@/lib/definitions";
import { SectionHeader } from "@/lib/definitions"
/*
    {
                    valueCards: result.json_data.valueCards,
                    sectionHeader: result.json_data.sectionHeader
                };
*/

type AboutDataContext = {
    valueCards: ValueCards
    sectionHeader: SectionHeader
}

export const useFetchAboutData = () => {

    const [aboutData, setAboutData] = useState<AboutDataContext | null>(null);

    useEffect(() => {

        const fetchData = async() => {
            try {

                const BASE_URL = process.env.NEXT_PUBLIC_SERVER_URL;

                if (!BASE_URL) {
                    throw new Error('Error getting BASE_URL from environment variable')
                }

                const id = id_mapper.layoutAboutData; // 4
                const API_URL = `${BASE_URL}/landingpage/${id}`

                const response = await fetch(API_URL);

                if (!response.ok) {
                    throw new Error('Error fetching DB')
                }

                const result = await response.json();

                // console.log('Result in useFetchAboutData is:',result)
                
                const data = {
                    valueCards: result.json_data.valueCards,
                    sectionHeader: result.json_data.sectionHeader
                };

                setAboutData(data)



            } catch (error) {
                throw new Error(`Error fetching DB: ${error}`)
            }
        }

        fetchData()


    },[])

    return {
        aboutData
    }

}
import { useEffect, useState } from "react"
import { FooterResponseType } from '@/lib/context/FooterContext'

export const useFetchFooterData = () => {

    const [footerData, setFooterData] = useState<FooterResponseType | null>(null);

    useEffect(() => {

        const fetchData = async() => {

            const BASE_URL = process.env.NEXT_PUBLIC_SERVER_URL

            if (!BASE_URL) {
                throw new Error('Unable to retrieve environment variable')
            }

            const API_URL = `${BASE_URL}/footer`

            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error('Error fetching DB')
            }

            const result = await response.json();

            // console.log('Result in useFetchFooterData is', result)

            const footerResult = {
                footerGrid: result[0].json_data,
                footerDetails: result[1].json_data
            }

            // console.log('Footer result is:', footerResult)
            setFooterData(footerResult)
        }

        fetchData()

    },[])

    return {
        footerData
    }

}
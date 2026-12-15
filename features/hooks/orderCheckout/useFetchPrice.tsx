import { useState, useEffect } from "react"

export const useFetchPrice = (orderId: string) => {

    const [transportPrice, setTransportPrice] = useState<number | null>(null)

    useEffect(() => {

        if (!orderId) {
            return;
        }

        const fetchPrice = async(orderId: string) => {

            try {
                const BASE_URL = process.env.NEXT_PUBLIC_QUOTE_SUBMIT
                // http://localhost:3030/transportquote
                if (!BASE_URL) {
                    throw new Error('Unable to retrieve environment variable from .env file')
                }

                const API_URL = `${BASE_URL}/${orderId}/price`
                // http://localhost:3030/transportquote/24/price
                const response = await fetch(API_URL);

                if (!response.ok) {
                    throw new Error(`Error fetching record from ${API_URL}: ${response.status}, ${response.statusText}`)
                }

                const result = await response.json();

                setTransportPrice(result)


            } catch (error) {
                throw new Error(`Error fetching DB ${error}`)
            }

        }

        fetchPrice(orderId)

       

    },[])

    return {
        transportPrice
    }

}
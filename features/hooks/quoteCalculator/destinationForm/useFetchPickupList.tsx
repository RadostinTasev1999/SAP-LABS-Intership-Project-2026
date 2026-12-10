import { useEffect } from "react";

export const useFetchPickupList = (showResult: boolean, state: string, updateOriginState: (state: string) => void) => {

    useEffect(() => {

        if (!showResult) {
            return;
        }

        const fetchData = async() => {

          try {
            const BASE_URL = process.env.NEXT_PUBLIC_QUOTE_ZIPS
            // http://localhost:3030/zips
            const search_params = `?search=${state}`
            const API_URL = `${BASE_URL}${search_params}`

            const response = await fetch(API_URL);

            if (!response.ok) {
              throw new Error(`Error fetching URL:${API_URL}`)
            }
            
            const result = await response.json();

            const zips = result.map((el, index) => ({ id: index + 1, city: el.city, state: el.state, zip: el.zip }))

            console.log('Zips are:', zips)

            updateOriginState(zips)
            /*
            `${el.city}, ${el.state} ${el.zip}`
            */

          } catch (error) {
            console.log('Error fetching DataBase:', error)
          }
        }

        fetchData()
        
    },[state])

}
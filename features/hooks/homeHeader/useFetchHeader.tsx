import { useEffect, useState } from "react";

export default function useFetchHeader() {

    const [headerData, setHeaderData] = useState(null);

    useEffect(() => {

        const fetchData = async() => {

            try {
                // fetch db
                const DB_URL = process.env.NEXT_PUBLIC_SERVER_URL

                if (!DB_URL) {
                    throw new Error('Unable to retrieve DB_URL from environment variable')
                }
            
                const API_URL = `${DB_URL}/header`

                const response = await fetch(API_URL);

                if (!response.ok) {
                    throw new Error('Unable to fetch Database')
                }

                const result = await response.json()

                console.log(`Result data in useFetchHeader is:`, result)

                setHeaderData(result)

            } catch (error) {
                // throw error
                throw new Error(`Error fetching DB: ${error}`)
            }

        }

        fetchData()

    },[])

    return {
        headerData
    }

}
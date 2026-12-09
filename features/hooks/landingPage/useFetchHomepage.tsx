import { useEffect, useState } from "react"
import { PageDataType } from "@/lib/context/LandingPageContext"
import { databaseTableIndex } from "@/features/shared/utils/utils"


export const useFetchHomePage = () => {

    const [pageData, setPageData] = useState<PageDataType | null>(null)

    useEffect(() => {

        const fetchData = async() => {

            try {
                
                const BASE_URL = process.env.NEXT_PUBLIC_SERVER_URL

                if (!BASE_URL) {
                    throw new Error('Unable to retrieve BASE_URL from environment variable')
                }

                const API_URL = `${BASE_URL}/landingpage`

                const response = await fetch(API_URL);

                if (!response.ok) {
                    throw new Error(`Error ${response.status}`)
                }
                const result = await response.json();

                // console.log('Result in useFetchHomepage is:', result)



                const data = {
                    heroData: result[databaseTableIndex.heroData].json_data,
                    layoutCardData: result[databaseTableIndex.layoutCardData].json_data
                }
                setPageData(data)
                // TODO



            } catch (error) {
                throw new Error(`Error fetching data from DB ${error}`)
            }
        }

        fetchData()

    },[])

    return {
        pageData
    }

}
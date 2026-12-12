import { PageDataType } from "@/lib/context/LandingPageContext"
import { useState } from "react"
import { mainSectionData } from "@/lib/placeholderdata"


export const useHomepage = () => {

    const [pageData, setPageData] = useState(mainSectionData)

   

    return {
        pageData
    }

}
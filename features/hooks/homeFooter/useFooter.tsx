import { appFooter } from "@/lib/placeholderdata"
import { useState } from "react"

export const useFooter = () => {

    const [footerData, setFooterData] = useState(appFooter)

    

    return {
        footerData
    }

}
import { appHeader } from '@/lib/placeholderdata'
import { useState } from "react";

export default function useHeader() {

    const [headerData, setHeaderData] = useState(appHeader);

   

    return {
        headerData
    }

}
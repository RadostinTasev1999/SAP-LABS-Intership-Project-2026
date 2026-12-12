import { heroTimeline } from "@/lib/placeholderdata"
import { useState } from "react"


export const useTimelineInfo = () => {

    const [timelineData, setTimelinedata] = useState(heroTimeline)

   

    return {
        timelineData
    }

}
import { useState,useEffect } from "react"
import { id_mapper } from "@/features/shared/utils/utils"
import { TimelineSteps } from '@/lib/definitions'
import { TimelineHeading } from '@/lib/definitions'


type TimelineState = {
    timelineSteps: TimelineSteps
    timelineHeading: TimelineHeading
}

export const useFetchTimeline = () => {

    const [timelineData, setTimelinedata] = useState<TimelineState | null>(null)

    useEffect(() => {

        const fetchData = async() => {

            try {
                const BASE_URL = process.env.NEXT_PUBLIC_SERVER_URL

                if (!BASE_URL) {
                    throw new Error('Could not read BASE_URL from environment variable')
                }
                const id = id_mapper.layoutTimelineData; // 3

                const API_URL = `${BASE_URL}/landingpage/${id}`

                const response = await fetch(API_URL);

                if (!response.ok) {
                    throw new Error(`Failed to fetch API: ${response.status}`)
                }

                const result = await response.json();
                // 

                const data = {
                    timelineSteps: result.json_data.timelineSteps,
                    timelineHeading: result.json_data.timelineHeading
                }
                
                setTimelinedata(data)



            } catch (error) {
                throw new Error(`Failed to Fetch DB: ${error}`)
            }

        }

        fetchData()
    },[])

    return {
        timelineData
    }

}
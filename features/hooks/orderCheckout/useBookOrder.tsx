import { useEffect, useState } from "react"
import { InitialCheckoutDataProp } from '@/lib/definitions'
import { CheckoutReducerAction } from "@/lib/definitions"

export const useBookOrder = (
    checkoutData: InitialCheckoutDataProp, 
    orderId: string, 
    updateCheckoutState: (action: CheckoutReducerAction) => void,
    handleNextStep: () => void
    ) => {

    const [isBooked, setIsBooked] = useState(false)

    useEffect(() => {

        if (!isBooked) {
            return;
        }

        const postBookingData = async() => {

            try {
                
                const API_URL = process.env.NEXT_PUBLIC_BOOKED_ORDERS;

                if (!API_URL) {
                    throw new Error('Could not retrieve API_URL from environment variable')
                }

                const bookedOrder = {
                    ...checkoutData,
                    quoteId: orderId
                };


                const response = await fetch(API_URL, {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify(bookedOrder)
                });

                if (!response.ok) {
                    throw new Error(`Failed to post data to ${API_URL}`)
                }


                // Hide Bookshipment form
                    updateCheckoutState({
                        type: 'HIDE_BOOKSHIPMENT',
                        field: 'showBookshipment',
                        value: false
                    })

                // Update next step
                   handleNextStep()

                // Show thank you page
                    updateCheckoutState({
                        type: 'SHOW_THANKYOU',
                        field: 'showThankYou',
                        value: true
                    })

            } catch (error) {
                throw new Error(`Failed to post order to db ${error}`)
            }
        }

         postBookingData()

    },[checkoutData])

    return {
        setIsBooked
    }
}
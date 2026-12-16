import { useEffect, useState } from "react"

const orderDetails = {
    serviceType: 'Door to Door',
    insurance: 'Included',
    transitTime: '7-9 days'
}

type OrderSummaryType = {
  distance: number;
  pickupDate: string;
  shipFrom: string;
  shipTo: string;
  transportType: string;
  serviceType: string;
  insurance: string;
  transitTime: string;
};


export const useFetchSummary = (orderId: string) => {
    // 24
    const [orderSummary, setOrderSummary] = useState<OrderSummaryType | null>(null);

    useEffect(() => {

        if (!orderId) {
            return;
        }

        const fetchQuoteData = async(orderId: string) => {

            try {
                const BASE_URL = process.env.NEXT_PUBLIC_QUOTE_SUBMIT

                if (!BASE_URL) {
                    throw new Error('Error retrieveing BASE_URL from environment variable')
                }

                const API_URL = `${BASE_URL}/${orderId}`
                // http://localhost:3030/transportquote/21
                const response = await fetch(API_URL);

                if (!response.ok) {
                    throw new Error(`Failed to GET resource from ${API_URL}: ${response.status}, ${response.statusText}`)  
                }

                const result = await response.json();

                const quote_summary = {
                        distance: result.miles,
                        pickupDate: result.pickup_date,
                        shipFrom: result.pickup_location,
                        shipTo: result.delivery_location,
                        transportType: result.transport_type,
                        serviceType: orderDetails.serviceType,
                        insurance: orderDetails.insurance,
                        transitTime: orderDetails.transitTime
                }

                setOrderSummary(quote_summary)

            } catch (error) {
                throw new Error(`Error fetching record ${orderId}, ${error}`)
            }

        }

        fetchQuoteData(orderId)

    },[])

    return {
        orderSummary
    }
}

/*
     useEffect(() => {

        const fetchOrder = async() => {

            try {

                const API_URL = process.env.NEXT_PUBLIC_QUOTE_URL

                if (!API_URL) {
                    throw new Error('Could not retrieve API_URL from environment variable')
                }

                const url = `${API_URL}/${orderId}`

                const response = await fetch(url);

                if (!response.ok) {
                    throw new Error(`Error fetching resource ${response.status}`)
                }

                const quoteData = await response.json();


                setOrderSummary((state) => (
                    {
                        ...state,
                        distance: quoteData.miles,
                        pickupDate: quoteData.contactDetails.pickupDate,
                        shipFrom: quoteData.destinationForm.pickupLocation,
                        shipTo: quoteData.destinationForm.deliveryLocation,
                        transportType: quoteData.destinationForm.transportType
                    }
                ))
            
            } catch (error) {
                throw new Error()
            }
        }

        fetchOrder()

    },[])
*/
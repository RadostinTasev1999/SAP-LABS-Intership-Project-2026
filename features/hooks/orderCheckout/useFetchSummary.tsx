import { useEffect, useState } from "react"

const orderDetails = {
    serviceType: 'Door to Door',
    insurance: 'Included',
    transitTime: '7-9 days'
}

const summaryData = {
    distance: "",
    pickupDate: "",
    shipFrom: "",
    shipTo: "",
    transportType: "",
    serviceType: orderDetails.serviceType,
    insurance: orderDetails.insurance,
    transitTime: orderDetails.transitTime
};

export const useFetchSummary = (orderId: string) => {

    const [orderSummary, setOrderSummary] = useState(summaryData);

    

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

    return {
        orderSummary
    }
}
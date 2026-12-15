import { InitialCheckoutDataProp } from '@/lib/definitions'

export const useBookShipment = () => {


    const bookOrder = async(checkoutData: InitialCheckoutDataProp, orderId: string) => {

        try {
            const BASE_URL = process.env.NEXT_PUBLIC_TRANSPORT_ORDER

            if (!BASE_URL) {
                throw new Error('Error retrieveing BASE_URL from environment variable')
            }

            const API_URL = `${BASE_URL}/${orderId}`
            // http://localhost:3030/transportorder/24

            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type':'application/json' },
                body: JSON.stringify(checkoutData)
            })

            if (!response.ok) {
                throw new Error(`Failed to POST data to ${API_URL}: ${response.statusText}, ${response.status}`)
            }

            const result = await response.json();

            console.log('Result is :', result);

        } catch (error) {
            throw new Error(`Failed to post data: ${error}`)
        }
    }

    return {
        bookOrder
    }

}
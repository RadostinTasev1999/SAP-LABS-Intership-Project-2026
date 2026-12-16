import { useEffect, useState } from "react"
import { quoteRecord } from '@/features/hooks/quoteDashboard/useFetchRecord'
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime"


export const useConfirmQuote = (quote_id: string | null, state: quoteRecord, router: AppRouterInstance) => {

    // create confirmState for quote confirmation
    const [isConfirmed, setIsConfirmed] = useState(false)

    useEffect(() => {

        if (!isConfirmed) {
            return;
        }

        const submitConfirmedQuote = async(quote_id: string | null) => {

            try {

                const BASE_URL = process.env.NEXT_PUBLIC_QUOTE_SUBMIT
                // http://localhost:3030/transportquote
                if (!BASE_URL || !quote_id) {
                    throw new Error('Error retrieveing URL parameters')
                }

                const API_URL = `${BASE_URL}/${quote_id}`
                // http://localhost:3030/transportquote/8

                const quote_data = state.data;

                const payload = {
                    transportType: quote_data?.transportType,
                    email: quote_data?.email,
                    phone: quote_data?.phone,
                    price: quote_data?.price,
                    miles: quote_data?.miles,
                    condition: quote_data?.condition
                }
                // http://localhost:3030/transportquote/8
                const response = await fetch(API_URL, {
                    method: 'PATCH',
                    headers: {
                        'Content-Type':'application/json'
                    },
                    body: JSON.stringify(payload)
                })

                if (!response.ok) {
                    throw new Error(`Error updating resource: ${response.status} ${response.statusText}`)
                }

                const result = await response.json();

                if (result.success) {
                    const uri_id = encodeURIComponent(quote_id)
                    router.push(`/checkout?quoteId=${uri_id}`)
                } else{
                    throw new Error('Error handling result!')
                }

                // Perform a PATCH request to modify the existing resource in DB

                // The PATCH method applies partial modifications to a resource.
                
            } catch (error) {
                throw new Error(`Error updating record: ${quote_id}`)
                
            }

        }

        submitConfirmedQuote(quote_id)

    },[isConfirmed])


    return {
        isConfirmed,
        setIsConfirmed
    }


}
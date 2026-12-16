import { useEffect, useState } from "react"
import { QuoteRecordData } from '@/lib/definitions'
import {quoteRecordData} from '@/lib/placeholderdata'


export type quoteRecord = {
    data: QuoteRecordData | null,
    loading: boolean,
    errors: {
        message: string
    }
}

export const useFetchRecord = (recordId: string | null) => {

    const [quoteRecord, setQuoteRecord] = useState<quoteRecord>({
        data: quoteRecordData,
        loading: false,
        errors: { message: '' }
    })

    useEffect(() => {

        if (!recordId) {
            return;
        }

        const fetchRecord = async(recordId: string) => {
            // 6
            // enable loading spinner
            setQuoteRecord((state) => ({...state, loading: true}))

            try {

                const API_URL = process.env.NEXT_PUBLIC_QUOTE_SUBMIT
                // http://localhost:3030/transportquote/6
                if (!API_URL) {
                    throw new Error('Unable to get API_URL from environment variable')
                }

                const response = await fetch(`${API_URL}/${recordId}`);

                if (!response.ok) {
                    throw new Error(`Error fetching record ${recordId} from DB`)
                }

                const quote_record = await response.json();  

               console.log('Quote record in useFetchRecord is',  quote_record) 
                
                const record_data = {
                    pickupLocation: quote_record.pickup_location,
                    deliveryLocation: quote_record.delivery_location,
                    transportType: quote_record.transport_type,
                    year: quote_record.year,
                    make: quote_record.make,
                    model: quote_record.model,
                    email: quote_record.email,
                    pickupDate: quote_record.pickup_date,
                    phone: quote_record.phone,
                    price: quoteRecord.data?.price ?? null,
                    miles: quoteRecord.data?.miles ?? "",
                    condition: quoteRecord.data?.condition ?? "",
                    id: recordId
                }

                setQuoteRecord(
                    {
                        data: record_data,
                        loading: false,
                        errors: { message: '' }
                    }
                )

                
               

            } catch (error) {
                setQuoteRecord({
                    data: null,
                    loading: false,
                    errors: { message: 'Failed to fetch quote record'}
                })
            } 

            

            

        }

        fetchRecord(recordId)

        

    

    },[])

    return {
        quoteRecord,
        setQuoteRecord
    }

}
"use client";

import { useEffect } from 'react';
import DashboardError from '@/components/layout/dashboard/DashboardError';
import { DashRing } from "@/components/shared/shadcn/dash-ring";
import { useFetchRecord } from "@/features/hooks/quoteDashboard/useFetchRecord";
import { useSearchParams } from "next/navigation";
import QuoteOfferCard from "./QuoteOfferCard";
import QuoteSideBar from "./QuoteSideBar";
import { useConfirmQuote } from '@/features/hooks/quoteDashboard/useConfirmQuote';
import { useRouter } from 'next/navigation';

export default function QuoteOffer() {

  const searchParams = useSearchParams();
  // quoteId=JA4oGR5IDgE
  const quote_id = searchParams.get('quoteId')
  // JA4oGR5IDgE

  const router = useRouter();

  const { isConfirmed, setIsConfirmed } = useConfirmQuote()

  const { quoteRecord, setQuoteRecord } = useFetchRecord(quote_id)
  /*
    {
        data: null,
        loading: false,
        errors: { message: '' }
    }
  */

  const updateRecordOffer = (price: number | null, miles?: string) => {

    if (!price) {
      return;
    }

    if (miles) {
      setQuoteRecord((state) => ({...state, data: {...state.data!, price: price, miles: miles }}))
    } else{
      setQuoteRecord((state) => ({...state, data: {...state.data!, price: price }}))
    }
  }

  const updateRecordData = (props: {field: string, inputValue: string}) => {
   /*
    {
    "field": "phone",
    "inputValue": "(555) 321-2232s"
}
   */
      switch (props.field) {
        case 'vehicle_condition_secondary':
          // Update quoteRecord state
          setQuoteRecord((state) => (
            {
              ...state,
              data: {
                ...state.data!,
                vehicleDetails: {
                  ...state.data!.vehicleDetails,
                  condition: props.inputValue
                }
              }
            }
          )
          )
          // update Record Offer
          const higherPrice = quoteRecord.data?.price ? quoteRecord.data?.price + 200 : null;

          updateRecordOffer(higherPrice)
          
          break;

        case 'vehicle_condition_primary':
          // update quoteRecord state
          setQuoteRecord((state) => (
            {
              ...state,
              data: {
                ...state.data!,
                vehicleDetails: {
                  ...state.data!.vehicleDetails,
                  condition: props.inputValue
                }
              }
            }
          )
          )

          // update record offer
          const lowerPrice = quoteRecord.data?.price ? quoteRecord.data?.price - 200 : null
          
          updateRecordOffer(lowerPrice)
          break;
      
        case 'trailer-open':
          // update quoteRecord state
          setQuoteRecord((state) => (
            {
              ...state,
              data: {
                ...state.data!,
                destinationForm: {
                  ...state.data!.destinationForm,
                  transportType: props.inputValue
                }
              }
            }
          ))
          // update recordOffer price
          const trailerOpenPrice = quoteRecord.data?.price ? quoteRecord.data?.price - 600 : null
          updateRecordOffer(trailerOpenPrice)
          break;
        default:
          break;

        case 'trailer-enclosed':
            // update record state
            setQuoteRecord((state) => (
              {
                ...state,
                data: {
                  ...state.data!,
                  destinationForm: {
                    ...state.data!.destinationForm,
                    transportType: props.inputValue
                  }
                }
              }
            ))
            // update record Offer
            const trailerEnclosedPrice = quoteRecord.data?.price ? quoteRecord.data?.price + 600 : null
            
            updateRecordOffer(trailerEnclosedPrice)
            
            break;

        case 'email':
            // update record state
            setQuoteRecord((state) => (
              {
                ...state,
                data: {
                  ...state.data!,
                  contactDetails: {
                    ...state.data!.contactDetails,
                    email: props.inputValue
                  }
                }
              }
            ))
          break;

        case 'phone':
            // update record state
            setQuoteRecord((state) => (
              {
                ...state,
                data: {
                  ...state.data!,
                  contactDetails: {
                    ...state.data!.contactDetails,
                    phone: props.inputValue
                  }
                }
              }
            ))
            break;
      }
  }

  const confirmQuote = (e: MouseEvent<HTMLButtonElement>) => {

    
    setIsConfirmed(true)
    // update state to trigger useEffect in custom hook
    /*
      {
        "data": {
          "destinationForm": {
            "pickupLocation": "New York, NY 10001",
            "deliveryLocation": "Los Angeles, CA 90001",
            "transportType": "enclosed"
        },
          "vehicleDetails": {
            "year": 2018,
            "make": "TESLA",
            "model": "Model S",
            "condition": "non-running"
        },
         "contactDetails": {
            "email": "bobchobobchev@hotmail.com",
            "pickupDate": "Within 30 days",
            "phone": "(555) 223-2222"
        },
          "price": 2028,
          "miles": 2796,
          "id": "fAQfi_8M3MQ"
       },
          "loading": false,
          "errors": {"message": ""}
}
    */
  }


  useEffect(() => {

    if (!isConfirmed) {
      return;
    }

    const postConfirmedQuote = async() => {

      try {
       
        const API_URL = process.env.NEXT_PUBLIC_QUOTE_URL

        if (!API_URL) {
          throw new Error('Error retrieveing API_URL from environment variable')
        }

        const url = `${API_URL}/${quote_id}`

        const data = {
          destinationForm: quoteRecord.data?.destinationForm,
          vehicleDetails: quoteRecord.data?.vehicleDetails,
          contactDetails: quoteRecord.data?.contactDetails,
          price: quoteRecord.data?.price,
          miles: quoteRecord.data?.miles,
          id: quoteRecord.data?.id
        }

        const response = await fetch(url,{
          method: 'PUT',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify(data)
        });

        if (!response.ok) {
          throw new Error('Failed to fetch API')
        }

        const savedQuote = await response.json();


        // route to checkout
        router.push(`/checkout?quoteId=${quote_id}`)
        /*
          {
    "data": {
        "destinationForm": {
            "pickupLocation": "New York, NY 10001",
            "deliveryLocation": "Los Angeles, CA 90001",
            "transportType": "open"
        },
        "vehicleDetails": {
            "year": 2018,
            "make": "TESLA",
            "model": "Model S",
            "condition": "running"
        },
        "contactDetails": {
            "email": "radostin@gmail.com",
            "pickupDate": "Within 30 days",
            "phone": "(555) 321-2232"
        },
        "price": 1228,
        "miles": 2796,
        "id": "fAQfi_8M3MQ"
    },
    "loading": false,
    "errors": {
        "message": ""
    },
    "id": "fAQfi_8M3MQ"
}
        
        */
      } catch (error) {
        
      }
    }

    postConfirmedQuote()
  },[isConfirmed])


  
  if (quoteRecord.loading) {
    return (   
        <DashRing className="size-12 mx-auto mt-60" />     
    )
  }

  if (quoteRecord.errors.message) {
    return (
      <DashboardError errorMessage={quoteRecord.errors.message} />
    )
  }

  return (
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-start gap-6 px-4 pb-8 pt-24 sm:px-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(18rem,0.85fr)] lg:gap-8 lg:px-8 lg:pb-12 lg:pt-28">
        {/* Quote Card */}

        <QuoteOfferCard
          recordData={quoteRecord.data}
          updateRecordOffer={updateRecordOffer}
          confirmQuote={confirmQuote}
        />

        {/* Quote SideBar */}

        <QuoteSideBar
          recordData={quoteRecord.data}
          updateRecordOffer={updateRecordOffer}
          updateRecordData={updateRecordData}
        />
      </div>
  );
}

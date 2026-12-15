"use client";

import DashboardError from '@/components/layout/dashboard/DashboardError';
import { DashRing } from "@/components/shared/shadcn/dash-ring";
import { useConfirmQuote } from '@/features/hooks/quoteDashboard/useConfirmQuote';
import { useFetchRecord } from "@/features/hooks/quoteDashboard/useFetchRecord";
import { useRouter, useSearchParams } from "next/navigation";
import QuoteOfferCard from "./QuoteOfferCard";
import QuoteSideBar from "./QuoteSideBar";

export default function QuoteOffer() {

  const searchParams = useSearchParams();
  const quote_id = searchParams.get('quoteId'); // 6

  const router = useRouter();

  const { quoteRecord, setQuoteRecord } = useFetchRecord(quote_id)

  const { isConfirmed, setIsConfirmed } = useConfirmQuote(quote_id, quoteRecord, router)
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

  const updateRecordData = (props: { field: string, inputValue: string }) => {
    /*
                   {
                        field: input_field, // phone
                        inputValue: input_value
                    }
    */
    switch (props.field) {
      case "vehicle_condition_secondary":
        // Update quoteRecord state
        setQuoteRecord((state) => ({
          ...state,
          data: {
            ...state.data!,
            condition: props.inputValue,
          },
        }));

        // update Record Offer
        const higherPrice = quoteRecord.data?.price
          ? quoteRecord.data?.price + 200
          : null;

        updateRecordOffer(higherPrice);

        break;

      case "vehicle_condition_primary":
        // update quoteRecord state
        setQuoteRecord((state) => ({
          ...state,
          data: {
            ...state.data!,
            condition: props.inputValue,
          },
        }));

        // update record offer
        const lowerPrice = quoteRecord.data?.price
          ? quoteRecord.data?.price - 200
          : null;

        updateRecordOffer(lowerPrice);
        break;

      case "trailer-open":
        // update quoteRecord state

        setQuoteRecord((state) => (
          {
            ...state,
            data: {
              ...state.data!,
              transportType: props.inputValue
            }
          }
        ))

        // update recordOffer price
        const trailerOpenPrice = quoteRecord.data?.price
          ? quoteRecord.data?.price - 600
          : null;
        updateRecordOffer(trailerOpenPrice);
        break;
      default:
        break;

      case "trailer-enclosed":
        // update record state

        setQuoteRecord((state) => (
          {
            ...state,
            data: {
              ...state.data!,
              transportType: props.inputValue
            }
          }
        ))

        // update record Offer
        const trailerEnclosedPrice = quoteRecord.data?.price
          ? quoteRecord.data?.price + 600
          : null;

        updateRecordOffer(trailerEnclosedPrice);

        break;

      case "email":
        // update record state

        setQuoteRecord((state) => (
          {
            ...state,
            data: {
              ...state.data!,
              email: props.inputValue
            }
          }
        ))

        break;

      case "phone":
        // update record state

        setQuoteRecord((state) => (
          {
            ...state,
            data: {
              ...state.data!,
              phone: props.inputValue
            }
          }
        ))

        break;
    }
  }

  const confirmQuote = (e: MouseEvent<HTMLButtonElement>) => {

    
    setIsConfirmed(true)
    // update state to trigger useEffect in custom hook
  
  }


  // useEffect(() => {

  //   if (!isConfirmed) {
  //     return;
  //   }

  //   const postConfirmedQuote = async() => {

  //     try {
       
  //       const API_URL = process.env.NEXT_PUBLIC_QUOTE_URL

  //       if (!API_URL) {
  //         throw new Error('Error retrieveing API_URL from environment variable')
  //       }

  //       const url = `${API_URL}/${quote_id}`

  //       const data = {
  //         destinationForm: quoteRecord.data?.destinationForm,
  //         vehicleDetails: quoteRecord.data?.vehicleDetails,
  //         contactDetails: quoteRecord.data?.contactDetails,
  //         price: quoteRecord.data?.price,
  //         miles: quoteRecord.data?.miles,
  //         id: quoteRecord.data?.id
  //       }

  //       const response = await fetch(url,{
  //         method: 'PUT',
  //         headers: {'Content-Type': 'application/json'},
  //         body: JSON.stringify(data)
  //       });

  //       if (!response.ok) {
  //         throw new Error('Failed to fetch API')
  //       }

  //       const savedQuote = await response.json();


  //       // route to checkout
  //       router.push(`/checkout?quoteId=${quote_id}`)

  //     } catch (error) {
        
  //     }
  //   }

  //   postConfirmedQuote()
  // },[isConfirmed])


  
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

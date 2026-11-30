"use client";

import DashboardError from '@/components/layout/dashboard/DashboardError';
import { DashRing } from "@/components/shared/shadcn/dash-ring";
import { useFetchRecord } from "@/features/hooks/quoteDashboard/useFetchRecord";
import { useSearchParams } from "next/navigation";
import QuoteOfferCard from "./QuoteOfferCard";
import QuoteSideBar from "./QuoteSideBar";

export default function QuoteOffer() {

  const searchParams = useSearchParams();
  // quoteId=JA4oGR5IDgE
  const quote_id = searchParams.get('quoteId')
  // JA4oGR5IDgE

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
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-4 sm:gap-8">
        {/* Quote Card */}

        <QuoteOfferCard
          recordData={quoteRecord.data}
          updateRecordOffer={updateRecordOffer}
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

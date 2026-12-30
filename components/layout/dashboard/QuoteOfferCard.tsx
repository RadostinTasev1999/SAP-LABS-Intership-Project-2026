"use client";

import ApproximateEqualsIcon from "@/components/shared/icons/ApproximateEquals";
import { useCalculateOffer } from "@/features/hooks/quoteDashboard/useCalculateOffer";
import { QuoteOfferCardProps } from "@/lib/definitions";
import { CheckCircle } from "lucide-react";
import { useRouter } from "next/navigation";
/*
{
    data: quoteRecordData,
    loading: false,
    errors: { message: "" },
  }
*/
export default function QuoteOfferCard({
  recordData,
  updateRecordOffer,
  confirmQuote,
}: QuoteOfferCardProps) {
  const router = useRouter();

  const { pickupLocation, deliveryLocation, miles, price } = recordData;

  useCalculateOffer(pickupLocation, deliveryLocation, updateRecordOffer);

  const handleBackClick = () => {
    router.back();
  };

  return (
    <div className="w-full min-w-0 rounded-2xl border border-slate-300 bg-blue-100/80 p-5 backdrop-blur-xs sm:p-7">
      {/* Header */}
      <div className="mb-[14px] text-[11px] font-bold uppercase tracking-[1px]">
        Your Quote
      </div>

      {/* Route information */}
      <div className="flex flex-wrap items-center gap-3 rounded-lg px-5 py-4 text-[13px] sm:px-4 sm:py-3.5">
        <span className="font-semibold">📍{pickupLocation}</span>

        <span className="text-xl font-bold">→</span>

        <span className="font-semibold">📍{deliveryLocation}</span>

        <span className="inline-flex items-center gap-1 font-semibold text-xs">
          <ApproximateEqualsIcon />
          {miles} Miles
        </span>
      </div>

      {/* Inoperable vehicle checkbox */}
      {/* Price */}

      {/* Price cards */}
      <div className="flex w-full justify-center">
        {/* Reccomended price card */}

        <div className="w-full max-w-md overflow-hidden border-t border-slate-400 ">
          <div className="p-3">
            {/* Price heading */}
            <div className="mb-5">
              <div className="price-title flex items-center justify-between gap-3">
                <span className="text-lg font-bold text-slate-800">
                  Full Service Price
                </span>
              </div>
            </div>
            {/* Price amout */}
            <div className="mb-6">
              {/* Current price */}
              <div id="price">
                <div
                  id="best-price"
                  className="text-3xl font-extrabold tracking-tight text-slate-900"
                >
                  <b className="mr-1 text-3xl font-semibold">$</b>
                  {price}
                </div>
              </div>
            </div>

            {/* Card benefits */}
            <div className="space-y-4">
              {/* Benefit 1 */}
              <div className="flex items-center gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center">
                  <CheckCircle />
                </div>
                <div>
                  <span className="text-sm font-medium text-slate-700">
                    Proper Due Diligence
                  </span>
                </div>
              </div>

              {/* Benefit 2 */}
              <div className="flex items-center gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center">
                  <CheckCircle />
                </div>
                <div>
                  <span className="text-sm font-medium text-slate-700">
                    Door to Door Car Pickup & Delivery
                  </span>
                </div>
              </div>
              {/* Benefit 3 */}
              <div className="flex items-center gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center">
                  <CheckCircle />
                </div>
                <div>
                  <span className="text-sm font-medium text-slate-700">
                    10+ Year Experience
                  </span>
                </div>
              </div>
              {/* Benefit 4 */}
              <div className="flex items-center gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center">
                  <CheckCircle />
                </div>
                <div>
                  <span className="text-sm font-medium text-slate-700">
                    Dedicated Dispatch and Customer Support Team from Booking to
                    Delivery
                  </span>
                </div>
              </div>
            </div>
            {/* Additional Description */}
            <div className="mb-4 mt-4 border-t border-slate-400 pt-4">
              <div>
                <span className="text-sm leading-6 text-slate-700">
                  Enjoy the peace of mind that comes with a professional team,
                  around-the-clock support, and expert oversight of your vehicle
                  from pick up to delivery.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Continue to booking button */}
      <button
        type="button"
        className="mt-2 w-full border-b border-slate-400 font-semibold text-green-600 sm:bg-green-600 sm:border sm:border-slate-300 sm:rounded-xl px-3.5 py-2.5 text-base sm:text-white hover:bg-green-500"
        onClick={confirmQuote}
      >
        Continue to booking
      </button>
      {/* Edit Quote Button */}
      <button
        type="button"
        className="mt-2 w-full border-b border-slate-400 font-semibold text-slate-800 sm:border sm:border-slate-300 sm:rounded-xl sm:bg-white/80 px-3.5 py-2.5 text-base hover:bg-gray-50"
        onClick={handleBackClick}
      >
        Back to Quote
      </button>
    </div>
  );
}

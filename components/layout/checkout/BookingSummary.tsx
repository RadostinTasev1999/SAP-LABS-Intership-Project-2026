"use client";

import { useFetchSummary } from "@/features/hooks/orderCheckout/useFetchSummary";
import { useSearchParams } from "next/navigation";
// import CheckedIcon from "@/components/shared/icons/CheckedIcon";

export default function BookingSummary() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("quoteId"); // 24

  const { orderSummary } = useFetchSummary(orderId!);

  return (
    <>
      <div className="border-b border-gray-200 px-5 py-4">
        <h2 className="text-base font-semibold text-gray-900">
          Booking Summary
        </h2>
      </div>
      {/* Summary rows */}
      <div className="divid-y divide-gray-200 px-5">
        {/* Distance */}
        <div className="grid grid-cols-[40%_60%] items-center gap-2 py-4">
          <dt className="text-sm text-gray-500">Distance</dt>

          <dd className="text-sm font-medium text-gray-900">
            {orderSummary?.distance} mi
          </dd>
        </div>
        {/* First available date */}
        <div className="grid grid-cols-[40%_60%] items-center gap-2 py-4">
          <dt className="flex items-center gap-1 text-sm text-gray-500">
            First avail. date
            <span
              title="Your first available date is the first date that we would try to pick up your vehicle. Most vehicles are picked up within 7 days of this date."
              className="cursor-help text-gray-400"
              aria-label="Information about first available date"
            >
              ⓘ
            </span>
          </dt>
          <dd className="flex items-center justify-between gap-2 text-sm font-medium text-gray-900">
            <span>{orderSummary?.pickupDate}</span>
          </dd>
        </div>

        {/* Ship from */}
        <div className="grid grid-cols-[40%_60%] items-center gap-2 py-4">
          <dt className="text-sm text-gray-500">Ship from</dt>

          <dd className="flex items-center justify-between gap-2 text-sm font-medium text-gray-900">
            <span>{orderSummary?.shipFrom}</span>
          </dd>
        </div>

        {/* Ship to */}
        <div className="grid grid-cols-[40%_60%] items-center gap-2 py-4">
          <dt className="text-sm text-gray-500">Ship to</dt>

          <dd className="flex items-center justify-between gap-2 text-sm font-medium text-gray-900">
            <span>{orderSummary?.shipTo}</span>
          </dd>
        </div>

        {/* Transport type */}
        <div className="grid grid-cols-[40%_60%] items-center gap-2 py-4">
          <dt className="flex items-center gap-1 text-sm text-gray-500">
            Transport Type
            <span
              title="Open trailers are the most cost-effective option. Enclosed trailers provide additional protection from weather and road debris."
              className="cursor-help text-gray-400"
              aria-label="Information about transport types"
            >
              ⓘ
            </span>
          </dt>
          <dd>
            <fieldset>
              <legend className="sr-only">Select Transport type</legend>
              <div>
                <dd className="text-sm font-medium text-gray-900">
                  {orderSummary?.transportType}
                </dd>
              </div>
            </fieldset>
          </dd>
        </div>

        {/* Service type */}
        <div className="grid grid-cols-[40%_60%] items-center gap-2 py-4">
          <dt className="flex items-center gap-1 text-sm text-gray-500">
            Service type
            <span
              title="Your vehicle will be picked up and delivered as close as legally and safely possible to the requested addresses."
              className="cursor-help text-gray-400"
              aria-label="Information about service type"
            >
              ⓘ
            </span>
          </dt>
          <dd className="text-sm font-medium text-gray-900">
            {orderSummary?.serviceType}
          </dd>
        </div>
        {/* Insurance */}
        <div className="grid grid-cols-[40%_60%] items-center gap-2 py-4">
          <dt className="flex items-center gap-1 text-sm text-gray-500">
            Insurance
            <span
              title="Your vehicle is insured during transportation. See your service agreement for coverage details."
              className="cursor-help text-gray-400"
              aria-label="Information about insurance"
            >
              ⓘ
            </span>
          </dt>
          <dd className="text-sm font-medium text-gray-900">
            {orderSummary?.insurance}
          </dd>
        </div>

        {/* Transit time */}
        <div className="grid grid-cols-[40%_60%] items-center gap-2 py-4">
          <dt className="flex items-center gap-1 text-sm text-gray-500">
            Transit time
            <span
              title="Transit time is calculated after vehicle pickup and does not include the pickup window."
              className="cursor-help text-gray-400"
              aria-label="Information about transit time"
            >
              ⓘ
            </span>
          </dt>
          <dd className="text-sm font-medium text-gray-900">
            {orderSummary?.transitTime}
          </dd>
        </div>
      </div>
    </>
  );
}

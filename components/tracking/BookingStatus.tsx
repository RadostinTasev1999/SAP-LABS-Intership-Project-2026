"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useFetchOrder } from "@/features/hooks/tracking/useFetchOrder";

export default function BookingStatus() {
  const searchParams = useSearchParams();
  const quote_id = searchParams.get("quoteId");

  const { orderData } = useFetchOrder(quote_id); // initially null

  /*
        -> Create a custom hook which fetches record by quote_id from TransportOrder table
        -> Render UI which visualizes:

            *orderId
            *order creation date
            *payment status
            *pickup and delivery adress
            *help
    */

  return (
    <section className="mx-auto my-8 w-full max-w-3xl px-4 text-gray-900 sm:px-6">
      <header className="flex flex-col gap-3 border-b border-gray-200 pb-5 sm:flex-row sm:items-start sm:justify-between">
        {/* Main heading and metadata */}
        <div>
          <h1
            id="booking-title"
            className="text-2xl font-semibold tracking-tight"
          >
            Booking Details
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Order #{orderData?.orderId}
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Booked {""}
            <time dateTime="">{orderData?.bookingDate}</time>
          </p>
        </div>
        {/* Payment status */}
        <div>
          <p className="mb-1 text-xs font-medium text-gray-500">
            Payment status
          </p>
          <span className="text-sm font-semibold text-blue-800">
            {orderData?.paymentStatus}
          </span>
        </div>
      </header>

      {/*  */}
      <div className="space-y-6 py-6">
        <section aria-labelledby="route-title">
          <h2 id="route-title" className="text-base font-semibold">
            Pickup and delivery
          </h2>

          <div className="mt-3 grid gap-6 sm:grid-cols-2">
            {/* Pickup */}
            <div className="border-l-2 border-blue-200 pl-4">
              <h3 className="text-sm font-medium text-gray-600">
                Pickup address
              </h3>
              <address className="mt-2 not-italic text-sm leading-6 text-gray-900">
                {orderData?.pickupAddress}
              </address>
            </div>
            {/* Delivery */}
            <div className="border-l-2 border-blue-200 pl-4">
              <h3 className="text-sm font-medium text-gray-600">
                Delivery address
              </h3>
              <address className="mt-2 not-italic text-sm leading-6 text-gray-900">
                {orderData?.deliveryAddress}
              </address>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="help-title"
          className="border-t border-gray-200 pt-5"
        >
          <h2 id="help-title" className="text-sm font-semibold">
            Need help with your booking?
          </h2>
          <p className="mt-1 text-sm text-gray-600">
            Contact our support team if you have questions about your booking or
            payment.
          </p>
          <Link
            href="/contact"
            className="mt-3 inline-flex text-sm font-medium text-blue-700 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
          >
            Contact support
          </Link>
        </section>
      </div>
    </section>
  );
}

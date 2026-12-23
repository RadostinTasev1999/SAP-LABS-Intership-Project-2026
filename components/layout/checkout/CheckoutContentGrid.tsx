import BookshipmentForm from "@/components/forms/checkoutForms/BookshipmentForm";
import DeliveryForm from "@/components/forms/checkoutForms/DeliveryForm";
import TransportForm from "@/components/forms/checkoutForms/TransportForm";
import VehiclePickup from "@/components/forms/checkoutForms/VehiclePickup";
import ThankYouPage from "@/components/shared/other/ThankYouPage";
import BookingSummary from "./BookingSummary";
import { useCheckoutContext } from "@/components/providers/CheckoutProvider";

export default function CheckoutContent() {
  const { checkoutState } = useCheckoutContext();

  /*
    {
      showTransport: true,
      showVehiclePickup: false,
      showVehicleDelivery: false,
      showBookshipment: false,
      showThankYou: false,
    };
  */

  return (
    <>
      {checkoutState.showThankYou ? (
        <ThankYouPage />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-start">
          {/* Left column */}
          <div className="min-w-0 max-w-2xl">
            {checkoutState.showTransport && <TransportForm />}
            {checkoutState.showVehiclePickup && <VehiclePickup />}
            {checkoutState.showVehicleDelivery && <DeliveryForm />}
            {checkoutState.showBookshipment && <BookshipmentForm />}
          </div>
          {/* Right column */}
          <aside className="min-w-0 space-y-5 overflow-hidden rounded-lg border border-gray-200 bg-white">
            <BookingSummary />
          </aside>
        </div>
      )}
    </>
  );
}
//

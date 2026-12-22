import CheckoutPage from "@/components/layout/checkout/CheckoutPage";
import AppHeader from "@/components/layout/header/Header";
import AppFooter from "@/components/layout/footer/Footer";

export default function BookingPage() {
  return (
    <>
      <AppHeader />

      {/* Checkout Page */}
      <CheckoutPage />

      <div className="pt-10 bg-gray-50">
        <AppFooter />
      </div>
    </>
  );
}

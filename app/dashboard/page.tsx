import QuoteOffer from "@/components/layout/dashboard/QuoteOffer";
import AppHeader from "@/components/layout/header/Header";
import { DashRing } from "@/components/shared/shadcn/dash-ring";
import { Suspense } from "react";
import AppFooter from "@/components/layout/footer/Footer";

export default function Dashboard() {
  return (
    <>
      <AppHeader />
      <div className="w-full min-h-screen bg-slate-50">
        <Suspense fallback={<DashRing className="size-12 mx-auto mt-60" />}>
          <QuoteOffer />
        </Suspense>
      </div>
      <div className="pt-8 bg-slate-50">
        <AppFooter />
      </div>
    </>
  );
}

import AppHeader from "@/components/layout/header/Header";
import AppFooter from "@/components/layout/footer/Footer";
import QuoteOffer from "@/components/layout/dashboard/QuoteOffer";
import { DashRing } from "@/components/shared/shadcn/dash-ring";
import { Suspense } from "react";

// static data imports
// import { footerGridData } from "@/lib/placeholderdata";
// import { footerBottomData } from "@/lib/placeholderdata";

export default function Dashboard() {
  return (
    <>
      <AppHeader />
      <div className="w-full min-h-screen bg-slate-100">
        <Suspense fallback={<DashRing className="size-12 mx-auto mt-60" />}>
          <QuoteOffer />
        </Suspense>
      </div>
      {/* <AppFooter
        footerGridData={footerGridData}
        footerBottomData={footerBottomData}
      /> */}
    </>
  );
}

"use client";

import { getIcon } from "@/features/shared/utils/utils";
import { useServiceContext } from "@/lib/context/ServiceSectionContext";

import HeroServiceDetail from "@/components/layout/hero/HeroServiceDetail";
import { Fragment } from "react";

export default function HeroServiceRight() {
  const { serviceDetails } = useServiceContext();

  return (
    <div className="rounded-3xl border border-white/70 bg-white/90 p-6 shadow-lg shadow-slate-900/5 backdrop-blur-md md:col-span-1 lg:col-span-6 sm:p-8">
      {/* Factors */}
      <div className="w-full flex flex-col gap-6">
        {serviceDetails.detailsItems.map((el) => {
          return (
            <Fragment key={el.id}>
              <HeroServiceDetail
                Icon={getIcon(el.icon)}
                heading={el.heading}
                description={el.description}
                PlusIcon={getIcon(serviceDetails.plusIcon)}
              />
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}

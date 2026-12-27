"use client";

import { getIcon } from "@/features/shared/utils/utils";
import { useServiceContext } from "@/lib/context/ServiceSectionContext";

import HeroServiceDetail from "@/components/layout/hero/HeroServiceDetail";
import { Fragment } from "react";

export default function HeroServiceRight() {
  const { serviceDetails } = useServiceContext();

  return (
    <div className="md:col-span-1 lg:col-span-6">
      {/* Factors */}
      <div className="w-full flex flex-col gap-6">
        {getIcon(serviceDetails.divider)}

        {serviceDetails.detailsItems.map((el) => {
          return (
            <Fragment key={el.id}>
              <HeroServiceDetail
                Icon={getIcon(el.icon)}
                heading={el.heading}
                description={el.description}
                PlusIcon={getIcon(serviceDetails.plusIcon)}
              />
              {getIcon(serviceDetails.divider)}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}

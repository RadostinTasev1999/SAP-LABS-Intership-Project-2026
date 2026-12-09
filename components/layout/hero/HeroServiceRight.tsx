'use client'

import { getIcon } from '@/features/shared/utils/utils';
import { useServiceContext } from '@/lib/context/ServiceSectionContext';

import HeroServiceDetail from "@/components/layout/hero/HeroServiceDetail";

export default function HeroServiceRight() {

  const { serviceInfo } = useServiceContext()

  const { serviceDetails } = serviceInfo

  return (
    <div className="md:col-span-1 lg:col-span-6">
      {/* Factors */}
      <div className="w-full flex flex-col gap-6">
        {getIcon(serviceDetails.divider)}
        
        {serviceDetails.detailsItems.map((el) => {
          
          return (
            <>
              <HeroServiceDetail
                key={el.id}
                Icon={getIcon(el.icon)}
                heading={el.heading}
                description={el.description}
                PlusIcon={getIcon(serviceDetails.plusIcon)}
              />
              {getIcon(serviceDetails.divider)}
            </>
          );
        })}
      </div>
    </div>
  );
}

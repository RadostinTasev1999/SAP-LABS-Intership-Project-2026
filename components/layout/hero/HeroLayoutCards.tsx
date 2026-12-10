import CardDivider from "@/components/shared/divider/CardDivider";
import HeroCard from "./HeroCard";
import CheckBadge from "@/components/shared/icons/CheckBadge";
import RouteIcon from "@/components/shared/icons/RouteIcon";
import TruckIcon from "@/components/shared/icons/TruckIcon";
import ChevronRight from "@/components/shared/icons/ChevronRight";

import { RecordKeyType } from "@/lib/definitions";
import { RecordValueType } from "@/lib/definitions";

import { useLandingpageContext } from "@/lib/context/LandingPageContext";

export default function HeroLayoutCards() {
  const landingPageContext = useLandingpageContext();

  if (!landingPageContext?.pageData) {
    return;
  }

  const { layoutCardData } = landingPageContext.pageData;

  const getIcon = (icon: RecordKeyType) => {
    // CheckBadge
    const reducer: Record<RecordKeyType, RecordValueType> = {
      "CheckBadge": CheckBadge,
      "RouteIcon": RouteIcon,
      "TruckIcon": TruckIcon,
    };

    const Icon = reducer[icon];
    return <Icon />;
  };

  return (
    <div className="mx-auto flex flex-col sm:flex-row w-full max-w-7xl items-center justify-between px-6 py-6 md:px-8 md:py-8 lg:px-10 lg:py-10 rounded-b-2xl  bg-blue-50/90">
      {layoutCardData.map((el, index) => {
        const IconInstance = getIcon(el.icon);

        return (
          <>
            <HeroCard
              key={el.id}
              Icon={IconInstance}
              title={el.title}
              description={el.description}
              link={el.link}
              LinkIcon={<ChevronRight />}
            />
            {index < 2 && <CardDivider />}
          </>
        );
      })}
    </div>
  );
}
